# 🎙️ Multilingual Audio Chatbot

A full-stack multilingual voice chatbot that combines FastAPI backend with Next.js frontend. The application supports real-time audio conversations in multiple languages using Google Cloud Speech-to-Text, OpenAI GPT-4, and Google Cloud Text-to-Speech.

## ✨ Features

### Backend (FastAPI)
- **Speech-to-Text**: Converts audio input to text using Google Cloud Speech-to-Text API
- **AI Chat**: Processes conversations using OpenAI GPT-4 
- **Text-to-Speech**: Converts AI responses to audio using Google Cloud Text-to-Speech API
- **Multi-format Audio Support**: WAV, FLAC, MP3, OGG/Opus, WEBM/Opus, AMR
- **CORS Enabled**: Configured for frontend integration

### Frontend (Next.js + TypeScript)
- **Modern UI**: Built with Next.js 15 and TypeScript
- **Dracula Theme**: Custom dark theme with Tailwind CSS
- **Multi-language Support**: 10+ languages including English, Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi
- **Audio Recording**: File upload interface for audio input
- **Real-time Chat**: Live conversation display with audio playback
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Technology Stack

### Backend
- **FastAPI**: Modern Python web framework
- **Google Cloud Speech-to-Text**: Audio transcription
- **OpenAI GPT-4**: Conversational AI
- **Google Cloud Text-to-Speech**: Audio synthesis
- **Uvicorn**: ASGI server

### Frontend  
- **Next.js 15**: React framework
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React Hooks**: Modern React patterns

## 📋 Prerequisites

Before getting started, ensure you have:

1. **Python 3.8+** installed
2. **Node.js 18+** and **npm** installed  
3. **Google Cloud Project** with Speech-to-Text and Text-to-Speech APIs enabled
4. **OpenAI API key**
5. **Google Cloud Service Account** JSON file

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd MultiLingualChatBot
```

### 2. Backend Setup

#### Create Python Virtual Environment
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

#### Install Python Dependencies
```bash
pip install -r requirements.txt
```

**Note**: If you encounter issues with `soundfile`, install it separately:
```bash
pip install soundfile
```

#### Configure Environment Variables
Create a `.env` file in the root directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
GOOGLE_APPLICATION_CREDENTIALS=key.json
```

#### Set Up Google Cloud Credentials
1. Create a Google Cloud Project
2. Enable Speech-to-Text and Text-to-Speech APIs
3. Create a service account and download the JSON key file
4. Place the JSON file as `key.json` in the root directory

### 3. Frontend Setup

#### Navigate to Frontend Directory
```bash
cd frontend
```

#### Install Node.js Dependencies
```bash
npm install
```

## 🏃‍♂️ Running the Application

### Start the Backend Server

From the root directory:
```bash
# Make sure virtual environment is activated
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Start FastAPI server
uvicorn main:app --reload
```

The backend will be available at: `http://localhost:8000`

**API Documentation**: Visit `http://localhost:8000/docs` for interactive API documentation

### Start the Frontend Development Server

In a new terminal, from the `frontend` directory:
```bash
# Development mode
npm run dev

# Or production build
npm run build
npm start
```

The frontend will be available at: `http://localhost:3000`

## 🔄 Complete Workflow

1. **Record Audio**: Upload an audio file through the frontend interface
2. **Speech Recognition**: Audio is sent to `/speech-to-text` endpoint 
3. **AI Processing**: Transcribed text is sent to `/chat` endpoint with OpenAI GPT-4
4. **Speech Synthesis**: AI response is converted to audio via `/text-to-speech` endpoint
5. **Playback**: Generated audio is played back in the frontend

## 📡 API Endpoints

### 1. **POST /speech-to-text**
Converts audio files to text using Google Cloud Speech-to-Text.

**Request:**
- `audio`: Audio file (multipart/form-data)
  - Supported formats: WAV, FLAC, MP3, OGG/Opus, WEBM/Opus, AMR
  - WAV/LINEAR16 recommended for best results
- `language_code`: (optional) Language code, defaults to `en-US`
  - Examples: `en-US`, `hi-IN`, `bn-IN`, `ta-IN`, `te-IN`, etc.

**Response:**
```json
{
  "transcript": "Recognized text from audio"
}
```

**Example using curl:**
```bash
curl -X POST "http://localhost:8000/speech-to-text" \
  -F "audio=@your_audio.wav" \
  -F "language_code=en-US"
```

### 2. **POST /chat**
Processes text through OpenAI GPT-4 for intelligent responses.

**Request:**
- `text`: The user's message (form data)

**Response:**
```json
{
  "response": "AI-generated response"
}
```

**Example using curl:**
```bash
curl -X POST "http://localhost:8000/chat" \
  -F "text=Hello, how are you?"
```

### 3. **POST /text-to-speech**
Converts text to speech using Google Cloud Text-to-Speech.

**Request:**
- `text`: The text to synthesize (form data)
- `language_code`: (optional) Language code, defaults to `en-US`

**Response:**
- MP3 audio stream (binary data)

**Example using curl:**
```bash
curl -X POST "http://localhost:8000/text-to-speech" \
  -F "text=Hello, how are you?" \
  -F "language_code=en-US" \
  --output response.mp3
```

## 🌍 Supported Languages

The application supports the following languages:

| Language | Code | Native Name |
|----------|------|-------------|
| English (US) | `en-US` | English |
| Hindi | `hi-IN` | हिन्दी |
| Bengali | `bn-IN` | বাংলা |
| Tamil | `ta-IN` | தமிழ் |
| Telugu | `te-IN` | తెలుగు |
| Marathi | `mr-IN` | मराठी |
| Gujarati | `gu-IN` | ગુજરાતી |
| Kannada | `kn-IN` | ಕನ್ನಡ |
| Malayalam | `ml-IN` | മലയാളം |
| Punjabi | `pa-IN` | ਪੰਜਾਬੀ |

## 🧪 Testing the Backend

### Using Python Requests
```python
import requests

# Test speech-to-text
with open('audio_file.wav', 'rb') as f:
    response = requests.post(
        'http://localhost:8000/speech-to-text',
        files={'audio': f},
        data={'language_code': 'en-US'}
    )
    print(response.json())

# Test chat
response = requests.post(
    'http://localhost:8000/chat',
    data={'text': 'Hello, how are you?'}
)
print(response.json())

# Test text-to-speech
response = requests.post(
    'http://localhost:8000/text-to-speech',
    data={'text': 'Hello world', 'language_code': 'en-US'}
)
with open('output.mp3', 'wb') as f:
    f.write(response.content)
```

### Using FastAPI Interactive Docs
1. Start the backend server
2. Visit `http://localhost:8000/docs`
3. Use the interactive interface to test each endpoint

## 🎨 Frontend Features

### User Interface
- **Dark Theme**: Custom Dracula color scheme
- **Language Selector**: Dropdown to choose conversation language
- **File Upload**: Drag-and-drop or click to upload audio files
- **Chat Display**: Real-time conversation history
- **Audio Playback**: Built-in controls for generated speech

### Responsive Design
- Mobile-friendly interface
- Optimized for desktop and tablet screens
- Accessible design patterns

## 🔧 Development

### Backend Development
```bash
# Install development dependencies
pip install -r requirements.txt

# Run with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Run tests (if available)
pytest
```

### Frontend Development
```bash
cd frontend

# Development mode with hot reload
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Build for production
npm run build
```

## 📁 Project Structure

```
MultiLingualChatBot/
├── main.py                 # FastAPI backend application
├── requirements.txt        # Python dependencies
├── .env                   # Environment variables
├── key.json              # Google Cloud service account key
├── README.md             # Project documentation
├── temp_audio            # Temporary audio processing file
├── hindi.mp3             # Sample audio files
├── hindi_long.mp3        # Sample audio files
└── frontend/             # Next.js frontend application
    ├── package.json      # Node.js dependencies
    ├── next.config.ts    # Next.js configuration
    ├── tailwind.config.ts # Tailwind CSS configuration
    ├── tsconfig.json     # TypeScript configuration
    ├── src/
    │   └── app/
    │       ├── globals.css    # Global styles with Dracula theme
    │       ├── layout.tsx     # Root layout component
    │       └── page.tsx       # Main chat interface
    └── public/           # Static assets
```

## 🚨 Troubleshooting

### Common Issues

**1. Google Cloud Authentication Error**
```
Error: Could not automatically determine credentials
```
**Solution:** Ensure `key.json` is in the root directory and `GOOGLE_APPLICATION_CREDENTIALS` is set correctly.

**2. OpenAI API Error**
```
Error: Invalid API key provided
```
**Solution:** Verify your OpenAI API key in the `.env` file.

**3. Audio Format Not Supported**
```
Error: Unsupported audio format
```
**Solution:** Use supported formats (WAV, FLAC, MP3, OGG/Opus, WEBM/Opus, AMR). WAV is recommended.

**4. CORS Issues**
```
Error: Access to fetch blocked by CORS policy
```
**Solution:** Ensure the backend is running on port 8000 and frontend on port 3000.

**5. Missing Dependencies**
```
ModuleNotFoundError: No module named 'soundfile'
```
**Solution:** Install soundfile separately: `pip install soundfile`

### Performance Tips

1. **Audio Quality**: Use WAV format with 16kHz sample rate for best speech recognition
2. **File Size**: Large audio files (>1.9MB) automatically use long-running recognition
3. **Language Detection**: Specify correct language codes for better accuracy
4. **Network**: Ensure stable internet connection for API calls

## 🔒 Security Considerations

1. **API Keys**: Never commit API keys to version control
2. **Environment Variables**: Use `.env` file for sensitive configuration
3. **CORS**: Configure appropriate origins for production
4. **File Upload**: Validate audio file types and sizes
5. **Rate Limiting**: Consider implementing rate limiting for production use

## 🚀 Deployment

### Backend Deployment
```bash
# Using Gunicorn for production
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### Frontend Deployment
```bash
cd frontend
npm run build
npm start
```

### Docker Deployment (Optional)
Create `Dockerfile` for containerized deployment:

```dockerfile
# Backend Dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the troubleshooting section above
- Review the API documentation at `http://localhost:8000/docs`

---

**Built with ❤️ using FastAPI, Next.js, Google Cloud, and OpenAI** 