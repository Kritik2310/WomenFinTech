# Finicia — money confidence, one step at a time ✨

Finicia is a friendly financial learning space built with women in mind. Whether you’re just starting to manage your money or ready to explore investing, it helps make the next step feel a little clearer—and a lot less intimidating.

## Your money journey

- **Learn at your pace:** Explore short lessons, videos, tips, and quizzes on saving, investing, taxes, budgeting, and more.
- **See where it goes:** Add everyday expenses and get a simple category breakdown to make spending easier to understand.
- **Ask Finicia:** Chat with an AI finance helper for approachable answers to common money questions.
- **Find your people:** Visit the community space to share ideas and learn alongside others.

## Take it for a spin

You’ll need [Node.js](https://nodejs.org/) for the app, and [Python](https://www.python.org/) plus [Ollama](https://ollama.com/) if you want to use the AI chat. Start the frontend and backend in separate terminals.

### 1. Start the frontend

From the project folder, move into `frontend` and install the app packages:

```bash
cd frontend
npm install
npm run dev
```

Open the local address shown in the terminal to explore Finicia. The lessons and expense tracker are available while the frontend is running.

### 2. Start the AI chat service (optional)

In a second terminal, install the Python packages from the project folder:

```bash
python -m venv .venv
```

Activate the environment, then install the service packages:

```bash
# Windows PowerShell
.venv\Scripts\Activate.ps1

# macOS / Linux
source .venv/bin/activate

pip install fastapi uvicorn langchain-community langchain-huggingface langchain-core faiss-cpu sentence-transformers
```

Install and start Ollama, then download the model Finicia uses:

```bash
ollama pull mistral
```

With Ollama running, start the API from the `backend` folder:

```bash
cd backend
uvicorn app:app --reload
```

The chat service loads its existing finance knowledge index when it starts. Keep both the frontend and backend running while chatting.

## License

There is currently no `LICENSE` file in this repository, so no reuse or distribution terms have been specified. Add a license file before sharing or reusing the project under specific terms.

## A note about money

Finicia is for learning and general financial education. Its content and AI chat are not a substitute for advice tailored to your circumstances. Always check important financial decisions with a qualified professional.

---

Made to help more women feel informed, supported, and confident with money. 💜
