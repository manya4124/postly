# POSTLY deployment notes (Render)

This repository is configured for a single Render web service. The Express server serves the Vite production build from `client/dist`.

## Before deploying

1. Push this project to a GitHub repository.
2. Create a MongoDB Atlas database and obtain its connection URI. Add the Render service to the Atlas network access allowlist (or use the provider's recommended network configuration).
3. In Render, create a new Blueprint from the GitHub repository and select the included `render.yaml`.
4. Set `MONGO_URI` in the Render service environment to the Atlas connection URI.
5. Deploy and check `/api/health`.

## Important current limitations

The uploaded code is a foundation/demo build, not a production-ready release. Authentication handlers and middleware currently return demo identities/tokens; they do not verify passwords or JWTs. Letter controllers currently use demo in-memory data when MongoDB is unavailable, and the current routes do not implement full media upload, password-protected viewing, scheduled release, expiry enforcement, or persisted recipient responses. The Mongoose schemas describe several of these data structures, but schemas alone do not implement the workflows.

Do not use real personal letters or sensitive information until authentication, authorization, validation, media storage, and privacy controls are implemented and tested.
