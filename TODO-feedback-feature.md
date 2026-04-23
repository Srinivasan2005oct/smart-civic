# TODO: Add Feedback Feature for Citizen & Admin

## Steps:
1. [x] User approved plan
2. [x] Create backend/models/Feedback.js model
3. [x] Edit backend/server.js: Added Feedback endpoints (POST /feedback public, GET /feedback auth+admin, DELETE /feedback/:id auth+admin)
4. [x] Create frontend/src/pages/FeedbackForm.jsx (citizen form)
5. [x] Create frontend/src/pages/AdminFeedback.jsx (admin list/delete)
6. [x] Create CSS: FeedbackForm.css, AdminFeedback.css (reused ComplaintForm/AdminDashboard CSS)
7. [x] Edit frontend/src/App.jsx: Added routes /feedback (CitizenRoute), /admin/feedback (AdminRoute)
8. [x] Edit frontend/src/components/Navbar.jsx: Added 💬 Feedback for citizens, 📋 Manage Feedback for admins
9. [x] Ready for start/test: backend (`cd backend && node server.js`), frontend (`cd frontend && npm run dev`)
10. [x] Feature ready for test - submit feedback as citizen, manage as admin
11. [x] Update TODO complete
12. [x] attempt_completion
