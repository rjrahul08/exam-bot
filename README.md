# ABITM Online Examination System

## 1) Folder Structure

```
server/
  config/ controllers/ middleware/ models/ routes/ services/ exam-engine/ utils/
public/
  pages/admin/ pages/student/ css/ js/
scripts/
```

## 2) Database Models
- `Subject`, `Topic`, `Question`, `ExamAttempt`, `AdminUser` via Mongoose.

## 3) Exam Generation Engine
- Located in `server/exam-engine`.
- Weighted deterministic allocator (`weightageAllocator.js`).
- Randomized non-duplicate topic sampling and final shuffle (`examGenerator.js`).

## 4) APIs
- `POST /api/auth/login`
- `GET/POST/PUT/DELETE /api/subjects`
- `GET/POST/PUT/DELETE /api/topics`
- `GET /api/topics/validate/:subjectId`
- `GET/POST/PUT/DELETE /api/questions`
- `POST /api/exams/generate`
- `POST /api/exams/submit`
- `GET /api/attempts/:id`

## 5) Admin Backend
- JWT-protected CRUD for subjects, topics, questions.
- Weightage validation per subject.

## 6) Student Backend
- Exam generation endpoint and auto-scoring submission endpoint.

## 7) HTML Multipage UI
- Student routes: `/exam`, `/exam/start`, `/exam/attempt`, `/exam/result`
- Admin routes: `/admin/login`, `/admin/dashboard`, `/admin/subjects`, `/admin/topics`, `/admin/questions`

## 8) Styling System
- Modular CSS: `base.css`, `student.css`, `admin.css`
- Academic ABITM-inspired palette and typography.

## 9) GSAP Animation Layer
- Micro-interactions and subtle 3D-like orb motion in `public/js/animations.js`.

## 10) Run Locally
1. Copy `.env.example` to `.env` and update values.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed admin user:
   ```bash
   npm run seed
   ```
4. Start server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:4000/exam`.
