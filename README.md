# Schema-Smith: The Instant System Architect

Schema-Smith is a powerful AI-driven tool that instantly converts high-level product ideas into professional System Design documents. It generates visual Entity-Relationship (ER) diagrams, Cloud Architecture diagrams, and production-ready SQL schemas in a single pass.

## 🚀 Features

-   **One-Shot Architecture**: Type a simple idea (e.g., "Uber Clone"), and get a complete system design in seconds.
-   **Visual Diagrams**:
    -   **ER Diagram**: Visualizes database entities and relationships using `mermaid.js`.
    -   **Cloud Architecture**: Visualizes infrastructure components (Load Balancers, API Gateways, Microservices).
-   **SQL Scaffolding**: Automatically generates valid PostgreSQL `CREATE TABLE` scripts with Foreign Keys and constraints.
-   **Structured AI Output**: Uses advanced prompt engineering to force the LLM to return strict JSON, ensuring reliable parsing and rendering.

## 🛠️ Tech Stack

-   **Frontend**: [Next.js 14+](https://nextjs.org/) (App Router), [Material UI (MUI)](https://mui.com/), [Lucide React](https://lucide.dev/)
-   **Visualization**: [Mermaid.js](https://mermaid.js.org/)
-   **AI Inference**: [Hugging Face Inference API](https://huggingface.co/docs/huggingface.js/inference/README)
-   **Model**: `Qwen/Qwen2.5-Coder-32B-Instruct` (SOTA Open Source Coding Model)

## 📦 Getting Started

### Prerequisites

-   Node.js 18+
-   A Hugging Face Access Token (Free)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/schema-smith.git
    cd schema-smith
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment**:
    Create a `.env.local` file in the root directory and add your Hugging Face API key:
    ```env
    HF_API_KEY=hf_your_key_here
    ```

4.  **Run the application**:
    ```bash
    npm run dev
    ```

5.  **Open in Browser**:
    Visit `http://localhost:3000` to start architecting.

## 💡 Usage Examples

To get the best results, try prompts that imply complexity:

-   **"A ride-sharing platform like Uber with real-time tracking, surge pricing, and driver ratings."**
-   **"An e-commerce system like Amazon with inventory management, order processing, and user reviews."**
-   **"A project management tool like Jira with recursive sub-tasks, sprints, and user roles."**

## 🔧 Troubleshooting

-   **Diagrams not rendering?**
    The system includes auto-recovery for common syntax errors (e.g., spaces in IDs), but if a diagram fails, a red error box will display the raw code for debugging.
-   **API Errors?**
    Ensure your `HF_API_KEY` is valid and has permission to access the Inference API. If the model is overloaded, wait a few seconds and try again.

## 📄 License

This project is licensed under the MIT License.
