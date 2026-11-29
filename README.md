# ResponAI FE Repo

This Repo is a nextjs application that communicates with a nestJS backend. It uses the [OpenAI API](https://beta.openai.com/docs/api-reference/completions/create) to make completion requests based on user chat history.
It is based off the vercel [ai-chatgpt](https://github.com/vercel/examples/tree/main/solutions/ai-chatgpt) repo.
The backend for this application lives [here](https://github.com/Genie-Technologies/responai-nest-api/tree/main).

### Components

- Next.js
- OpenAI API (REST endpoint)
- API Routes (NestJS Backend)

### Getting Started

Rename [`.env.example`](.env.example) to `.env.local`:

```bash
cp .env.example .env.local
```

then, update `OPENAI_API_KEY` with your [OpenAI](https://beta.openai.com/account/api-keys) secret key.

You also need to configure Auth0 for login (see [Setting up Auth0](#setting-up-auth0) below). Without it, clicking "Log in" fails with a 500 error from `/api/auth/login`.

Next, run Next.js in development mode:

```bash
npm install
npm run dev

# or

yarn
yarn dev
```

The app should be up and running at http://localhost:3000.

### Setting up Auth0

Login is handled by [Auth0](https://auth0.com), a hosted authentication service, through the [`@auth0/nextjs-auth0`](https://github.com/auth0/nextjs-auth0) SDK. If you have not used Auth0 before, follow these steps. The free tier is enough for development.

1. Sign up or log in at [manage.auth0.com](https://manage.auth0.com).
2. Go to **Applications > Applications > Create Application**, name it, choose **Regular Web Applications**, and click **Create**.
3. Open the application's **Settings** tab and copy these values:
   - **Domain** (for example `dev-abc123.us.auth0.com`)
   - **Client ID**
   - **Client Secret**
4. Scroll to **Application URIs**, set the following, and click **Save Changes**:
   - **Allowed Callback URLs:** `http://localhost:3000/api/auth/callback`
   - **Allowed Logout URLs:** `http://localhost:3000`

   When you deploy, add your production URLs to both fields as well.
5. Generate a random session secret. This value does not come from Auth0. The SDK uses it to encrypt the session cookie:

   ```bash
   openssl rand -hex 32
   ```
6. Add the values to `.env.local`:

   | Variable                | Value                                                                  |
   | ----------------------- | ---------------------------------------------------------------------- |
   | `AUTH0_SECRET`          | The random string generated in step 5                                  |
   | `AUTH0_BASE_URL`        | `http://localhost:3000` locally, or your deployed site URL             |
   | `AUTH0_ISSUER_BASE_URL` | `https://` followed by your Auth0 Domain, for example `https://dev-abc123.us.auth0.com` |
   | `AUTH0_CLIENT_ID`       | Client ID from step 3                                                  |
   | `AUTH0_CLIENT_SECRET`   | Client Secret from step 3                                              |

7. Restart the dev server. Next.js only reads `.env.local` at startup.

Never commit `.env.local` or your Client Secret. `.env.local` is already in `.gitignore`. If you deploy to Vercel, add the same variables under **Project Settings > Environment Variables**.

#### Troubleshooting

- **A 500 from `/api/auth/login`:** open `http://localhost:3000/api/auth/login` directly in the browser. The page lists what is wrong, such as missing `AUTH0_*` variables, the `YOUR_TENANT` placeholder still in `AUTH0_ISSUER_BASE_URL`, or an Auth0 Domain that does not exist. Fix `.env.local` and restart the dev server.
- **"missing required error components, refreshing..." in the browser:** the dev server's `.next` build folder is out of date or corrupted, often because `npm run build` ran while `npm run dev` was running. Stop every running dev server, delete the folder with `rm -rf .next`, and run `npm run dev` again. Don't run `npm run build` while the dev server is running.
- **"Callback URL mismatch" on the Auth0 page:** the callback URL in step 4 is missing or does not exactly match `AUTH0_BASE_URL` plus `/api/auth/callback`.
- **Redirected to the wrong domain:** make sure `AUTH0_ISSUER_BASE_URL` starts with `https://` and has no trailing path.
- **Page shows "missing required error components, refreshing..." and keeps refreshing:** this comes from Next.js, not Auth0. The `.next` build folder was deleted or overwritten while `npm run dev` was running (for example by running `npm run build`, starting a second dev server, or a cloud sync tool such as iCloud or OneDrive touching the project folder). Stop the dev server, delete the cache with `rm -rf .next`, and run `npm run dev` again. If login still fails, the actual error is printed in the terminal running the dev server.

### Keep in Touch
- Author - [Shagun Mistry](https://twitter.com/mistry_shagun)
- Author - [Alex LeBron](https://twitter.com/lebron_tech)

### Screenshots
![ai_chat_landing](https://github.com/Genie-Technologies/ai-chat-next/assets/14829509/d7648ad1-e88c-47e9-a94c-24c714342292)

![chat_thread_landing](https://github.com/Genie-Technologies/ai-chat-next/assets/14829509/86e00d3f-cba6-4dc6-aa45-3d0b73e70d38)
![Screenshot 2024-01-15 at 3 59 58 PM](https://github.com/Genie-Technologies/ai-chat-next/assets/14829509/96db6265-13ee-44b2-b2af-8447f7eec359)
