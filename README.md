# Multi-Agent VC Investment Committee

AI investor is an advanced, automated Venture Capital Investment Committee platform. Powered by **FastAPI**, **LangGraph**, and the **Gemini API**, it processes pitch decks (PDF format), coordinates a debate between specialized AI investment agents, and generates a structured, high-conviction investment recommendation.

The platform provides a sleek, premium dark-mode dashboard built in **React + Vite** that displays real-time agent execution feeds, debates, rebuttal arguments, specialist deep-dives, and final partner decisions.

---

## 🏗️ Architecture & Agent Workflow

The backend coordinates a stateful multi-agent system structured via **LangGraph**. The workflow progresses sequentially from specialized analysis through an argumentative debate phase, ending in a final Investment Committee decision:

```mermaid
graph TD
    Start([Upload Pitch Deck PDF]) --> Extract[PyMuPDF Text Extraction]
    Extract --> Market[Market Analyst Specialist]
    Market --> Finance[Financial Analyst Specialist]
    Finance --> Founder[Founder & Team Specialist]
    
    subgraph Debate Arena
        Founder --> Bull[Bull Thesis Constructor]
        Bull --> Bear[Bear Thesis Challenger]
        Bear --> Rebuttal[Bull Rebuttal Agent]
    end
    
    Rebuttal --> Judge[IC Judge Partner]
    Judge --> End([Final Verdict: INVEST / PASS])

    style Start fill:#1e1e2f,stroke:#6366f1,stroke-width:2px,color:#fff
    style End fill:#1e1e2f,stroke:#10b981,stroke-width:2px,color:#fff
    style Debate Arena fill:#111827,stroke:#374151,stroke-width:1px,color:#fff
```

### 👥 Meet the Investment Committee Agents

1. **Market Analysis Specialist (`market_agent`)**  
   Audits the commercial space. Evaluates TAM/SAM/SOM, customer demographics, competitor profiles, and potential entry risks.
2. **Financial Analysis Specialist (`finance_agent`)**  
   Scrutinizes revenue models, claims of unit economics, burn-rate assumptions, and overall scalability.
3. **Founder & Team Specialist (`founder_agent`)**  
   Evaluates team domain expertise, historical execution signals, strengths, and human capital risks.
4. **Bull Thesis Constructor (`bull_agent`)**  
   Builds the most optimistic growth case, identifying competitive moats, market vectors, and asymmetric upsides.
5. **Bear Thesis Challenger (`bear_agent`)**  
   Acts as the ultimate skeptic, analyzing execution hurdles, structural risks, and highlighting critical failure modes.
6. **Bull Rebuttal Agent (`bull_rebuttal`)**  
   Directly responds to the Bear agent's concerns with targeted counter-arguments, mitigating risks and defending key moats.
7. **Investment Committee Judge Partner (`ic_judge_agent`)**  
   The senior partner who synthesizes all findings. Renders the final `INVEST` or `PASS` ruling, calculates a **Conviction Score (0.0 to 10.0)**, lists closing conditions, and summarizes committee logic.

---

## 📂 Project Structure

```
aimilan/
├── backend/
│   ├── app/
│   │   ├── agent/            # Individual agent personas and prompt structures
│   │   ├── graph/            # LangGraph workflow design & state control
│   │   ├── routes/           # FastAPI router endpoints (/run-analysis, etc.)
│   │   ├── schemas/          # Pydantic validation schemas for outputs & states
│   │   ├── services/         # Gemini LLM initialization service
│   │   ├── utils/            # PyMuPDF PDF parser utility
│   │   └── main.py           # FastAPI entry point
│   ├── uploads/              # Directory for temp uploaded PDFs
│   ├── .env                  # Environment secrets (GEMINI_API_KEY)
│   ├── requirements.txt      # Python dependencies
│   └── venv/                 # Python Virtual Environment
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Core Dashboard UI
│   │   ├── App.css           # Custom styling classes
│   │   ├── index.css         # Styling system & theme colors
│   │   └── main.jsx          # React entry point
│   ├── package.json          # Node dependencies & run scripts
│   └── vite.config.js        # Vite configurations
└── .gitignore                # Global workspace ignore rules
```

---

## ⚡ Prerequisites

To run this project locally, ensure you have:
* **Python 3.10+** installed.
* **Node.js 18+** & `npm` installed.
* A valid **Gemini API Key**.

---

## 🚀 Step-by-Step Setup & Execution

### 1. Backend Setup & Run

Open a terminal window and navigate to the backend directory:

```bash
cd backend
```

#### Create and Activate Virtual Environment:
* **Windows (PowerShell):**
  ```powershell
  python -m venv venv
  .\venv\Scripts\Activate.ps1
  ```
* **macOS / Linux:**
  ```bash
  python3 -m venv venv
  source venv/bin/activate
  ```

#### Install Dependencies:
```bash
pip install -r requirements.txt
```

#### Configure Environment Variables:
Create a `.env` file in the `backend/` directory and add your Gemini API Key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

#### Run the FastAPI Server:
```bash
uvicorn app.main:app --reload
```
The backend server will run at [http://localhost:8000](http://localhost:8000). You can access the auto-generated Swagger API documentation at [http://localhost:8000/docs](http://localhost:8000/docs).

---

### 2. Frontend Setup & Run

Open a new terminal window and navigate to the frontend directory:

```bash
cd frontend
```

#### Install Node Dependencies:
```bash
npm install
```

#### Run the Frontend Development Server:
```bash
npm run dev
```

The frontend dashboard will run locally, usually at [http://localhost:5173](http://localhost:5173).

---

## 📊 Core Features in Action

> [!NOTE]
> The application uses real-time API calls combined with an interactive terminal-style logging panel in the UI, allowing you to trace the exact chain of thought of each agent as they execute the LangGraph state steps.

* **Drag-and-Drop Interface:** Easily upload any pitch deck PDF file up to 20MB.
* **Audit Stream Logs:** Watch live terminal logging as LangGraph invokes specialists, triggers the debate, and waits for the IC judge.
* **Committee Debate Arena Tab:** Read side-by-side arguments from the Bull (growth vectors, competitive moats) and the Bear (deal breakers, execution risks).
* **Rebuttal Tab:** Dive into the point-by-point rebuttal dialog between the agents and see the revised long-term deal thesis.
* **Specialist Deep-Dives Tab:** Expand comprehensive reports from the Market, Financial, and Founder specialists with domain-specific metrics.
* **IC Judgment Banner:** Instantly see the final partner ruling, investment conviction score, winning debate side, and closing conditions.

