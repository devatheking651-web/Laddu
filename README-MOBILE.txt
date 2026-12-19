UN AZHAGAI - VERCEL DEPLOYMENT
==============================

IMPORTANT:
This ZIP contains the complete website source. I cannot directly push it
to your GitHub repository from this chat. You can upload this ZIP's files
to your repository using GitHub in your mobile browser.

YOUR REPOSITORY:
https://github.com/Devatheking651-web/Laddu

1. DATABASE
-----------
Open Vercel Marketplace and add Neon:
https://vercel.com/marketplace/neon/neon

Create/connect a Neon Postgres database to your Vercel project.
Copy its DATABASE_URL connection string.

2. CREATE ADMIN PASSWORD HASH
------------------------------
On a computer with Node.js:
  npm install
  npm run hash-password

Enter a password of at least 12 characters.
Copy the generated bcrypt hash.

If you only have a phone, use a trusted computer or a secure local
Node.js environment to generate the hash. Do not paste your password
into a random online hash website.

3. UPLOAD TO GITHUB USING MOBILE
--------------------------------
Open:
https://github.com/Devatheking651-web/Laddu

Extract this ZIP first. In GitHub:
- Open the repository.
- Use Add file > Upload files.
- Upload the extracted project files and folders, preserving structure.
- Commit the changes.

Do not upload .env.local or any real credentials.

4. DEPLOY ON VERCEL
-------------------
Open:
https://vercel.com/new

Import Devatheking651-web/Laddu.
Add these environment variables in Project Settings > Environment Variables:

DATABASE_URL = your Neon connection string
ADMIN_USERNAME = your chosen username
ADMIN_PASSWORD_HASH = generated bcrypt hash
ADMIN_SESSION_SECRET = a random secret of at least 32 characters

Generate a secret with:
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

Deploy or redeploy after adding the variables.

5. WEBSITE ADDRESSES
--------------------
Main website:
https://YOUR-VERCEL-DOMAIN/

Admin dashboard:
https://YOUR-VERCEL-DOMAIN/admin

Message API:
https://YOUR-VERCEL-DOMAIN/api/message

The actual Vercel domain is assigned after deployment.

6. SECURITY
-----------
- Keep all environment variables private.
- Never commit passwords, database URLs or session secrets.
- Use a strong unique admin password.
- Enable HTTPS (Vercel provides it).
- Test login, saving, refreshing and logout before sharing.

DATABASE NOTE:
The first request to /api/message creates the message table and
inserts the original message automatically.
