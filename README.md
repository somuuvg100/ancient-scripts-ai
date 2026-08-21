# Ancient Scripts AI

An AI-assisted platform for analyzing images of ancient inscriptions.

## ✨ Key Features

- **Interactive Visualization:** See sign boundaries in real-time.
- **Detailed Analysis:** Get confidence scores for each symbol.
- **Corpus Matching:** Cross-reference against known archaeological tablets.

## 🏗️ Project Structure

```text
NLP_Project/
├── backend/       # FastAPI backend, ML models, and data pipeline
└── frontend/      # React 19 + TypeScript + Vite frontend
```

## 🔄 Workflow

1. **Upload:** User uploads an image of an ancient inscription via the React frontend.
2. **Process:** The FastAPI backend processes the image using OpenCV and ML models.
3. **Analyze:** The pipeline identifies bounding boxes and classifies ancient symbols.
4. **Match:** Symbols are cross-referenced against known archaeological corpus data.
5. **Present:** Results, confidence scores, and structural hypotheses are displayed in an interactive dashboard.

## 📸 Screenshots

[![Upload Screen](assets/upload_screen.png)](assets/upload_screen.png)
*Upload an image of an ancient inscription.*

[![Analysis Dashboard](assets/analysis_dashboard.png)](assets/analysis_dashboard.png)
*Interactive dashboard with bounding boxes and predictions.*

[![Detailed Report](assets/detailed_report.png)](assets/detailed_report.png)
*Exportable detailed research report.*

## 🚀 Quick Start

### 1. Start the Backend (API)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # On Linux/Mac use: source .venv/bin/activate
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

### 2. Start the Frontend (UI)

```bash
cd frontend
npm install
npm run dev
```

## 👨‍💻 Author

**Somashankar**

- GitHub: [somuuvg100](https://github.com/somuuvg100)
- LinkedIn: [Somashankar .](https://www.linkedin.com/in/somashankar-6115b8325/)
