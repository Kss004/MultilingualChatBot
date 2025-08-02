from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from google.cloud import speech, texttospeech
import openai
import os
from dotenv import load_dotenv
from io import BytesIO
import soundfile as sf

# Loading the environment variables
load_dotenv()

# Setting up OpenAI and Google Cloud credentials
openai.api_key = os.getenv("OPENAI_API_KEY")
os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")

app = FastAPI()

# Add CORS middleware so that 
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

speech_client = speech.SpeechClient()
tts_client = texttospeech.TextToSpeechClient()

@app.post("/speech-to-text")
async def speech_to_text(audio: UploadFile = File(...), language_code: str = Form("en-US")):
    audio_bytes = await audio.read()
    filename = audio.filename.lower()
    # Save to temp file to read sample rate
    with open("temp_audio", "wb") as f:
        f.write(audio_bytes)
    # Detect sample rate
    try:
        sample_rate = sf.info("temp_audio").samplerate
    except Exception:
        sample_rate = None

    if filename.endswith(".wav"):
        encoding = speech.RecognitionConfig.AudioEncoding.LINEAR16
    elif filename.endswith(".flac"):
        encoding = speech.RecognitionConfig.AudioEncoding.FLAC
    elif filename.endswith(".mp3"):
        encoding = speech.RecognitionConfig.AudioEncoding.MP3
    elif filename.endswith(".ogg") or filename.endswith(".opus") or filename.endswith(".webm"):
        encoding = speech.RecognitionConfig.AudioEncoding.OGG_OPUS
    elif filename.endswith(".amr"):
        encoding = speech.RecognitionConfig.AudioEncoding.AMR_WB
    else:
        raise HTTPException(status_code=400, detail="Unsupported audio format. Please upload WAV, FLAC, MP3, OGG/Opus, WEBM/Opus, or AMR files.")

    audio_config = speech.RecognitionConfig(
        encoding=encoding,
        language_code=language_code,
        sample_rate_hertz=sample_rate if sample_rate else 16000,  # fallback to 16000 if unknown
    )
    audio_data = speech.RecognitionAudio(content=audio_bytes)
    if len(audio_bytes) > 1.9 * 1024 * 1024:
        operation = speech_client.long_running_recognize(config=audio_config, audio=audio_data)
        response = operation.result(timeout=180)
    else:
        response = speech_client.recognize(config=audio_config, audio=audio_data)
    transcript = " ".join([result.alternatives[0].transcript for result in response.results])
    if not transcript.strip():
        raise HTTPException(status_code=400, detail="No speech recognized")
    return {"transcript": transcript.strip()}

@app.post("/chat")
async def chat(text: str = Form(...)):
    try:
        completion = openai.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": text}]
        )
        response = completion.choices[0].message.content
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"OpenAI error: {str(e)}")

@app.post("/text-to-speech")
async def text_to_speech(text: str = Form(...), language_code: str = Form("en-US")):
    synthesis_input = texttospeech.SynthesisInput(text=text)
    voice = texttospeech.VoiceSelectionParams(
        language_code=language_code,
        ssml_gender=texttospeech.SsmlVoiceGender.NEUTRAL
    )
    audio_config = texttospeech.AudioConfig(
        audio_encoding=texttospeech.AudioEncoding.MP3
    )
    response = tts_client.synthesize_speech(
        input=synthesis_input, voice=voice, audio_config=audio_config
    )
    return StreamingResponse(BytesIO(response.audio_content), media_type="audio/mp3") 