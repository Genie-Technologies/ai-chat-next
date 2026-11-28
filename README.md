# ResponAI frontend

Next.js frontend for [responai-nest-api](https://github.com/Genie-Technologies/responai-nest-api). Chat, users, threads, messages, and the live socket all go to that API.

In development the API URL is `http://localhost:3001`. In production it is `https://aichatapi.lebroncode.com`. Both are set in [`next.config.js`](next.config.js); you do not put the API URL in `.env.local`.

The UI was originally based on the Vercel [ai-chatgpt](https://github.com/vercel/examples/tree/main/solutions/ai-chatgpt) example.

## Prerequisites

- Node.js 18.17 or later
- [responai-nest-api](https://github.com/Genie-Technologies/responai-nest-api) running locally on port **3001**
- A Firebase web app (the values under Project settings → General → Your apps)
- An Auth0 application (the `/chat` page requires a logged-in user)
- An OpenAI API key for the local Next.js routes in `pages/api`


If you do not have access to an existing Firebase project, create one. A Firebase account is a Google account.

1. Sign in at [console.firebase.google.com](https://console.firebase.google.com).
2. Click **Add project**, name it, and turn **Google Analytics** on. Analytics is what creates `measurementId`.
3. On the project overview, click the **Web** icon (`</>`), register the app, and leave **Firebase Hosting** unchecked.
4. Copy the `firebaseConfig` object into the variables above.

The same object is under **Project settings → General → Your apps** if you close that screen. Sign-in for this app is Auth0, so Firebase Authentication is unnecessary. Turn on **Storage** only if you use the Captionr upload screen.


## Start the app

**1. Start the API.** Follow the backend repo and leave it listening on port 3001. This frontend calls it for `/ai/chat`, `/users`, `/threads`, `/messages`, and the `/ws-chat` socket.

**2. Install dependencies.**

```bash
npm install
```

**3. Create your env file.**

```bash
cp .env.example .env.local
```

**4. Fill in `.env.local`.** Every Firebase value has to be a non-empty string. Empty values make Next.js print `Invalid next.config.js options` on startup, and Firebase will not initialize.

| `.env.local` | Firebase web config field |
| --- | --- |
| `FIREBASE_API_KEY` | `apiKey` |
| `FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `FIREBASE_PROJECT_ID` | `projectId` |
| `FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `FIREBASE_APP_ID` | `appId` |
| `FIREBASE_MEASUREMENT_ID` | `measurementId` |

Auth0 (required to open `/chat`):

| Variable | Value |
| --- | --- |
| `AUTH0_SECRET` | Long random string. Generate one with `openssl rand -hex 32` |
| `AUTH0_BASE_URL` | `http://localhost:3000` |
| `AUTH0_ISSUER_BASE_URL` | Your Auth0 domain, for example `https://your-tenant.us.auth0.com` |
| `AUTH0_CLIENT_ID` | Auth0 application client ID |
| `AUTH0_CLIENT_SECRET` | Auth0 application client secret |

In the Auth0 application, set **Allowed Callback URLs**, **Allowed Logout URLs**, and **Allowed Web Origins** to `http://localhost:3000`.

`OPENAI_API_KEY` is used by the local routes `pages/api/chat.ts` and `pages/api/captionr.ts`. Completions from the chat screen are sent to responai-nest-api, which uses its own OpenAI configuration.

**5. Start the frontend.**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Chat lives at [http://localhost:3000/chat](http://localhost:3000/chat) and redirects to Auth0 until you are signed in.

On a successful start you should see `Ready` and the Firebase `env.* is missing` lines should be gone. Restart the dev server after changing `.env.local`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Keep in touch

- [Shagun Mistry](https://twitter.com/mistry_shagun)
- [Alex LeBron](https://twitter.com/lebron_tech)

## Screenshots

![ai_chat_landing](https://github.com/Genie-Technologies/ai-chat-next/assets/14829509/d7648ad1-e88c-47e9-a94c-24c714342292)

![chat_thread_landing](https://github.com/Genie-Technologies/ai-chat-next/assets/14829509/86e00d3f-cba6-4dc6-aa45-3d0b73e70d38)
![Screenshot 2024-01-15 at 3 59 58 PM](https://github.com/Genie-Technologies/ai-chat-next/assets/14829509/96db6265-13ee-44b2-b2af-8447f7eec359)
