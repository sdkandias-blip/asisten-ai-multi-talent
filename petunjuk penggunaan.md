# 🤖 MindEase AI Chatbot oleh GUSTI SAID KANDIAS

Full-stack AI chatbot dengan multiple persona menggunakan Google Gemini 2.5 Flash. Aplikasi web modern dengan interface yang ramah pengguna untuk berbagai kebutuhan: kesehatan mental, pendidikan, programming, dan customer service.

![Chatbot Preview][https://via.placeholder.com/800x400/4f46e5/ffffff?text=MindEase+AI+Chatbot](https://sdkandias-blip-asisten-ai-multi-tal.vercel.app/))

## ✨ Fitur Utama

- **🎭 Multiple AI Personas**: 4 persona berbeda dengan kepribadian unik
- **💬 Real-time Chat**: Percakapan multi-turn dengan history tersimpan
- **🎨 Modern UI**: Glassmorphism design dengan Tailwind CSS
- **📱 Responsive**: Mobile-friendly interface
- **🔄 Typing Animation**: Indikator "mengetik" saat AI memproses
- **💾 Local Storage**: Chat history persist di browser
- **🚀 Quick Start**: Opsi chat awal untuk memulai percakapan
- **🔒 Secure**: API key aman di backend

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Struktur web
- **Tailwind CSS** - Styling modern
- **Vanilla JavaScript** - Interaktivitas
- **Font Awesome** - Icons

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Web framework
- **@google/genai** - Gemini AI SDK
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### AI Integration
- **Google Gemini 2.5 Flash** - Large Language Model
- **Dynamic System Instructions** - Persona-based prompts

## 📁 Struktur Project

```
gemini-chatbot/
├── node_modules/          # Dependencies
├── public/                # Frontend files
│   ├── index.html        # Main UI
│   └── (style.css & script.js integrated)
├── .env                   # Environment variables
├── .gitignore            # Git ignore rules
├── package.json          # Project config
├── index.js              # Backend server
└── README.md             # Documentation
```

## 🚀 Instalasi & Menjalankan

### Prerequisites
- Node.js v20 atau lebih baru
- NPM atau Yarn
- API Key Google Gemini (dari [Google AI Studio](https://aistudio.google.com/apikey))

### Langkah Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/username/gemini-chatbot.git
   cd gemini-chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment**
   ```bash
   cp .env.example .env
   # Edit .env dan isi GEMINI_API_KEY dengan API key Anda
   ```

4. **Jalankan aplikasi**
   ```bash
   npm start
   ```

5. **Buka browser**
   ```
   http://localhost:3000
   ```

## 🎭 AI Personas

### 1. MindEase AI 🤗
**Kesehatan Mental Companion**
- Empati dan dukungan emosional
- Teknik relaksasi dan afirmasi positif
- Saran konsultasi profesional jika diperlukan

### 2. EduBot AI 📚
**Asisten Pendidikan**
- Penjelasan konsep step-by-step
- Bahasa sederhana dan sabar
- Contoh praktis untuk pemahaman

### 3. CodeMate AI 💻
**Programming Assistant**
- Bantuan debugging dan coding
- Penjelasan algoritma teknis
- Solusi praktis untuk development

### 4. HelpBot AI 🎧
**Customer Service**
- Jawaban FAQ yang jelas
- Bantuan produk dan layanan
- Proses komplain yang efisien

## 🔄 Flow Program

### 1. User Interface Layer
```
User → Browser → HTML/CSS/JS Interface
```
- User memilih persona AI
- Muncul opsi chat awal sesuai persona
- Input dikirim via form submission

### 2. Frontend Processing
```
JavaScript → Event Handling → API Call
```
- Tangkap input user
- Validasi dan format data
- Kirim POST request ke `/api/chat`

### 3. Backend Processing
```
Express Server → Request Validation → AI Integration
```
- Terima request JSON
- Validasi conversation array
- Pilih system instruction berdasarkan persona
- Generate prompt untuk Gemini AI

### 4. AI Processing
```
Gemini API → Natural Language Processing → Response Generation
```
- Analisis input dengan LLM
- Generate response berdasarkan persona
- Temperature: 0.7, Top-P: 0.9, Top-K: 40

### 5. Response Flow
```
AI Response → Backend → Frontend → UI Update
```
- Backend ekstrak response text
- Kirim JSON response ke frontend
- Update chat interface
- Simpan ke localStorage

### 6. Persistence & State
```
localStorage → Chat History → Session Management
```
- Simpan conversation history
- Restore state saat refresh
- Manage persona selection

## 📡 API Endpoints

### POST /api/chat
Endpoint utama untuk chat interaction.

**Request Body:**
```json
{
  "conversation": [
    { "role": "user", "text": "Halo!" },
    { "role": "model", "text": "Halo! Ada yang bisa saya bantu?" }
  ],
  "persona": "mental-health"
}
```

**Response:**
```json
{
  "result": "Halo! Saya MindEase, siap mendengarkan ceritamu."
}
```

**Error Response:**
```json
{
  "error": "Terjadi kesalahan pada server AI."
}
```

## 🎨 UI/UX Features

- **Glassmorphism Design**: Efek kaca modern
- **Gradient Backgrounds**: Visual yang menenangkan
- **Smooth Animations**: Fade-in dan typing indicators
- **Responsive Grid**: Persona selection yang rapi
- **Color-coded Personas**: Tema warna per AI personality
- **Mobile Optimized**: Touch-friendly interface

## 🔐 Security & Best Practices

- **API Key Protection**: Key disimpan di server-side
- **Input Validation**: Sanitasi data di frontend & backend
- **Error Handling**: Graceful error messages
- **CORS Enabled**: Cross-origin requests allowed
- **Environment Variables**: Sensitive data terpisah

## 🐛 Troubleshooting

### Port 3000 sudah digunakan
```bash
# Kill process menggunakan port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Atau ubah port di .env
PORT=3001
```

### API Key error
- Pastikan API key valid dari Google AI Studio
- Check koneksi internet
- Verify quota Gemini API

### Dependencies error
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📈 Performance Optimization

- **Lazy Loading**: Components load on demand
- **Debounced Input**: Reduce API calls
- **Local Caching**: Chat history di browser
- **Optimized Bundles**: Minimal dependencies

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🙏 Acknowledgments

- **Google Gemini AI** - Powerful language model
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome** - Icon library
- **Express.js** - Minimalist web framework

## 📞 Support

Jika ada pertanyaan atau masalah:
- Buat issue di GitHub
- Email: sdkandias1@gmail.com
- Dokumentasi: [Wiki](https://github.com/username/gemini-chatbot/wiki)

---

**Built with ❤️ using Node.js, Express, and Google Gemini AI**

⭐ Star this repo if you find it helpful!
