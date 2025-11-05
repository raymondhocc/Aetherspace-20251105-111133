# AetherSpace: Illustrative Avatar Demo

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/raymondhocc/Aetherspace-20251105-111133)

AetherSpace is a whimsical and visually captivating web application that demonstrates real-time avatar interaction using the LiveKit framework. Users can join virtual rooms where they are represented by charming, illustrative avatars. These avatars come to life by reacting to the user's voice, with their mouths animating whenever they speak.

This project serves as a direct and engaging showcase of LiveKit's real-time data track and voice activity detection capabilities, all powered by a secure token-generation backend running on Cloudflare Workers. The entire experience is wrapped in a playful, illustrative art style, making it a delightful piece of interactive art.

## Key Features

- **Real-Time Avatar Interaction**: See avatars of all participants in a room update in real-time.
- **Voice-Activated Animation**: Avatars' mouths animate when a user is speaking, providing instant visual feedback.
- **Secure Backend**: LiveKit access tokens are securely generated on a Cloudflare Worker, never exposing API keys to the client.
- **Lobby & Room System**: A simple and intuitive flow for users to enter their name and join a shared virtual space.
- **Illustrative Design**: A unique, hand-drawn aesthetic with custom SVG avatars and backgrounds.
- **Responsive Perfection**: A flawless and beautiful experience across all device sizes, from mobile to desktop.

## Technology Stack

- **Frontend**: React, Vite, Tailwind CSS, shadcn/ui, Framer Motion, Zustand
- **Backend**: Cloudflare Workers, Hono, Zod
- **Real-Time Communication**: LiveKit Client SDK, LiveKit Server SDK
- **Language**: TypeScript
- **Icons**: Lucide React

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [Bun](https://bun.sh/) package manager
- A [Cloudflare account](https://dash.cloudflare.com/sign-up)
- A [LiveKit Cloud account](https://cloud.livekit.io/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/aetherspace.git
    cd aetherspace
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

3.  **Set up environment variables:**

    Create a `.dev.vars` file in the root of the project. You will need to get your API Key, API Secret, and WebSocket URL from your LiveKit project settings.

    ```ini
    # .dev.vars

    # LiveKit Configuration
    LIVEKIT_API_KEY="your_livekit_api_key"
    LIVEKIT_API_SECRET="your_livekit_api_secret"
    LIVEKIT_WEBSOCKET_URL="wss://your-livekit-project.livekit.cloud"

    # The template includes Cloudflare AI bindings, which can be left blank if not used.
    CF_AI_BASE_URL=""
    CF_AI_API_KEY=""
    ```

### Running the Development Server

Start the Vite development server and the local Wrangler instance for the worker:

```bash
bun dev
```

The application will be available at `http://localhost:3000`.

## Usage

1.  Open the application in your browser.
2.  You will be greeted by the **Lobby** screen.
3.  Enter your name and a room name.
4.  Click "Join AetherSpace".
5.  Grant microphone permissions when prompted by your browser.
6.  You will enter the **Room**, where you'll see your avatar and others who join. Speak into your microphone to see your avatar animate!
7.  Use the on-screen controls to mute/unmute your microphone or leave the room.

## Deployment

This project is designed for seamless deployment to Cloudflare Pages and Workers.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/raymondhocc/Aetherspace-20251105-111133)

### Manual Deployment Steps

1.  **Build the project:**
    This command bundles the frontend application and the worker code.
    ```bash
    bun build
    ```

2.  **Deploy to Cloudflare:**
    This command will deploy your application and worker to your Cloudflare account. You will be prompted to log in if you haven't already.
    ```bash
    bun deploy
    ```

3.  **Configure Production Environment Variables:**
    After deploying, you must configure your secrets in the Cloudflare dashboard.
    - Go to your Worker's settings page.
    - Navigate to **Settings** > **Variables**.
    - Add the following secrets under **Environment Variable Bindings**:
        - `LIVEKIT_API_KEY`: Your LiveKit API Key.
        - `LIVEKIT_API_SECRET`: Your LiveKit API Secret.
        - `LIVEKIT_WEBSOCKET_URL`: Your LiveKit WebSocket URL.
    - Click **Save and deploy**.

## Important Notes

- **API Keys**: Your LiveKit API Key and Secret must be kept secure. They are only used within the Cloudflare Worker and are never exposed to the client-side application.
- **Microphone Permissions**: The application requires microphone access to detect voice activity. The user experience for granting permissions should be as smooth as possible.
- **Environment Variables**: The application will not function correctly without the proper LiveKit environment variables configured for both local development (`.dev.vars`) and production (Cloudflare dashboard).

## License

This project is licensed under the MIT License.