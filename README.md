# Gemini Node.js RAG (Retrieval-Augmented Generation)

A lightweight, zero-database Retrieval-Augmented Generation (RAG) system built with **Node.js** (native ES modules) and the official **Google Gen AI SDK** (`@google/genai`).

Put your documents (`.txt`, `.md`, `.pdf`) in the `docs/` folder, index them into a local JSON vector store, and ask questions through an interactive terminal interface. Gemini answers **strictly using the retrieved context** and cites the source files used.

---

## Features

- **Native ES Modules**: Clean, modern JavaScript (no build step, no TypeScript).
- **Document Support**: Parses `.txt`, `.md`, `.pdf` (via `pdf-parse`), and `.xlsx`/`.xls` spreadsheets (via `xlsx`).
- **Flexible Document Folders**: Automatically scans `docs/` and `data/` directories.
- **Gemini Powered**:
  - Embedding model: `gemini-embedding-001`
  - Chat model: `gemini-2.5-flash` (with automatic fallback to `gemini-3.8-flash`)
- **Zero-Database Vector Store**: Persists embeddings in `./vector_store/index.json`.
- **Hand-written Cosine Similarity**: Pure JavaScript vector similarity calculation without heavy external vector DB dependencies.
- **Smart Chunking**: Splits documents into ~500 word chunks with 50-word sliding overlap.
- **Resilient & Error-Tolerant**:
  - Handles missing API keys and empty `docs/` folder cleanly.
  - Automatically retries once on Gemini API rate limits (`429` / `RESOURCE_EXHAUSTED`).
  - Gracefully skips unreadable PDFs or unsupported file formats without crashing.

---

## Project Structure

```text
rag-project/
├── docs/                 (your documents go here)
│   └── sample.txt        (pre-loaded sample document for immediate testing)
├── vector_store/         (auto-created local JSON vector store)
│   └── index.json
├── src/
│   ├── loader.js         (loads .pdf, .txt, .md files with error handling)
│   ├── chunker.js        (~500 word chunks, 50 word overlap)
│   ├── embeddings.js     (embed text via Gemini, batching & rate limit retry)
│   ├── indexer.js        (chunks & embeds documents into vector_store/index.json)
│   ├── retriever.js      (embeds query, top 4 chunks via hand-written cosine similarity)
│   ├── llm.js            (strict prompt context builder & Gemini 2.5 Flash query)
│   └── main.js           (interactive readline CLI Q&A loop)
├── .env.example          (sample environment file)
├── .gitignore            (ignores node_modules, .env, vector_store)
├── package.json          (scripts: start, reindex)
└── README.md
```

---

## Prerequisites

- **Node.js**: Version 20.0.0 or higher (`node -v`)
- **Google Gemini API Key**: Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Your API Key
Create a `.env` file in the root directory by copying `.env.example`:

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**Linux / macOS:**
```bash
cp .env.example .env
```

Open `.env` and replace `your-key-here` with your Gemini API key:
```env
GEMINI_API_KEY=AIzaSy...
```

### 3. Run the Application
```bash
npm start
```
- If the vector store does not exist yet, it will automatically parse and index documents in `docs/`.
- Then, it starts the interactive Q&A loop in your terminal.

### 4. Rebuild the Index (When Adding New Documents)
Whenever you add, modify, or remove files in `docs/`, rebuild the vector store by running:
```bash
npm run reindex
```

---

## Example Q&A Session

Using the included `docs/sample.txt` (Project Nova Lunar Habitat Architecture):

```text
Question: Who is the lead life support officer?

Searching for relevant context...
Querying Gemini with retrieved context...

Answer:
The lead life support officer is Dr. Elena Rostova, formerly of the European Space Research Institute.

Sources:
- sample.txt
```

```text
Question: What is the backup power source and how large is it?

Searching for relevant context...
Querying Gemini with retrieved context...

Answer:
The backup power source is a high-efficiency triple-junction gallium-arsenide (GaAs) solar array covering 350 square meters.

Sources:
- sample.txt
```

```text
Question: What is the capital of France?

Searching for relevant context...
Querying Gemini with retrieved context...

Answer:
I don't know based on the documents.

Sources:
- sample.txt
```

To exit the assistant, type `exit` or `quit`.

