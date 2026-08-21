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

<img width="1708" height="816" alt="Screenshot 2026-08-21 183415" src="https://github.com/user-attachments/assets/5be396be-fd29-4ac0-800f-9c9ca85bd2a0" />
*Upload an image of an ancient inscription.*




<img width="1768" height="867" alt="Screenshot 2026-08-21 183829" src="https://github.com/user-attachments/assets/fa9aea6b-7051-4dec-b146-259eb8d36b28" />
*Interactive dashboard with bounding boxes and predictions.*




<img width="823" height="754" alt="Screenshot 2026-08-21 183856" src="https://github.com/user-attachments/assets/e1a4e8fd-3d67-4198-9872-271f623e4244" />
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
