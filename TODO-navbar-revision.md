# Navbar Revision TODO

## Revised Plan Steps:
- [x] Step 1: Create TODO-navbar-revision.md (done)
- [x] Step 2: Update App.jsx (conditional Navbar, /track protection, conditional padding)
- [x] Step 3: Fix TrackComplaint.jsx hook typo
- [x] Step 4: Update TODO and complete

## Status: COMPLETE - Revisions applied:
- Navbar hidden on home page (/)
- Navbar shown on all other pages (/complaint, /track, /admin, /user, logins)
- /track protected with CitizenRoute (requires citizen login; redirects unauth)
- Fixed useAuthContext() → useAuth() in TrackComplaint.jsx
- Dynamic paddingTop ('80px' or '0') based on navbar visibility
- Changes preserve app structure; Navbar functional with auth/role logic

Test with: cd frontend && npm run dev
- Home: No navbar, full bleed
- /track without login: Protected/redirect
- After citizen login: Navbar + protected track access
