# How to Upload to GitHub

Since I have already initialized the local repository and made the first commit for you, you just need to connect it to GitHub.

### 1. Create a Repository on GitHub
1.  Go to [GitHub.com](https://github.com) and log in.
2.  Click the **+** icon in the top right and select **New repository**.
3.  Name it `coffee-landing-page` (or whatever you prefer).
4.  **Do not** check "Initialize this repository with a README" (since you already have one).
5.  Click **Create repository**.

### 2. Push Your Code
Copy the commands shown on the GitHub "Quick setup" page under **"…or push an existing repository from the command line"**.

They will look like this (run these in your terminal):

```bash
git remote add origin https://github.com/YOUR_USERNAME/coffee-landing-page.git
git branch -M main
git push -u origin main
```

*(Replace `YOUR_USERNAME` with your actual GitHub username)*

### Summary of what I did locally:
-   Initialized a new Git repository (`git init`).
-   Created a standard `.gitignore` file.
-   Added all project files.
-   committed them as "Initial commit".
