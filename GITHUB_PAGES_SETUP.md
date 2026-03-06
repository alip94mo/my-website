# Publish this site on GitHub Pages

Follow these steps to put your website online for free.

---

## 1. Create a GitHub account (if you don’t have one)

- Go to [github.com](https://github.com) and sign up.

---

## 2. Create a new repository on GitHub

1. Click **“+”** (top right) → **“New repository”**.
2. **Repository name:** e.g. `my-portfolio` or `mahboobeh-falamarz`  
   (for a personal site at `username.github.io`, name it exactly **`username.github.io`**).
3. Choose **Public**.
4. Do **not** check “Add a README” (you already have files).
5. Click **“Create repository”**.

---

## 3. Push your project from your computer

Open **Terminal** (or Cursor’s terminal), go to your project folder, then run:

```bash
cd "/Users/mohammad/Downloads/My Webseite"

# Initialize Git (only needed once)
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: portfolio site"

# Add your GitHub repo as remote (replace YOUR_USERNAME and YOUR_REPO with yours)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Rename branch to main (if needed) and push
git branch -M main
git push -u origin main
```

When Git asks for login, use your GitHub username and a **Personal Access Token** (not your password).  
To create a token: GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Generate new token** (with `repo` scope).

---

## 4. Turn on GitHub Pages

1. On GitHub, open your repository.
2. Go to **Settings** → **Pages** (left sidebar).
3. Under **“Build and deployment”**:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
4. Click **Save**.

After a minute or two, your site will be at:

- **Project site:** `https://YOUR_USERNAME.github.io/YOUR_REPO/`  
  Example: `https://jane.github.io/my-portfolio/`
- **User/org site** (if repo name is `YOUR_USERNAME.github.io`):  
  `https://YOUR_USERNAME.github.io/`

---

## 5. Update the site later

After you change files locally:

```bash
cd "/Users/mohammad/Downloads/My Webseite"
git add .
git commit -m "Describe your changes"
git push
```

GitHub Pages will automatically redeploy (usually within 1–2 minutes).

---

## Tips

- Use **`username.github.io`** as the repo name if you want the site at `https://username.github.io/` (no `/repo-name` in the URL).
- Links in this project are relative (`index.html`, `kontakt.html`, etc.), so they work on GitHub Pages.
- To use a custom domain later: **Settings** → **Pages** → **Custom domain**.
