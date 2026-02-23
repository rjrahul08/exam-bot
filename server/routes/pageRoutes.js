const path = require('path');
const express = require('express');

const router = express.Router();

const pages = {
  '/': 'pages/student/exam.html',
  '/exam': 'pages/student/exam.html',
  '/exam/start': 'pages/student/exam-start.html',
  '/exam/attempt': 'pages/student/exam-attempt.html',
  '/exam/result': 'pages/student/exam-result.html',
  '/admin/login': 'pages/admin/login.html',
  '/admin/dashboard': 'pages/admin/dashboard.html',
  '/admin/subjects': 'pages/admin/subjects.html',
  '/admin/topics': 'pages/admin/topics.html',
  '/admin/questions': 'pages/admin/questions.html'
};

Object.entries(pages).forEach(([route, pagePath]) => {
  router.get(route, (req, res) => {
    res.sendFile(path.join(__dirname, '..', '..', 'public', pagePath));
  });
});

module.exports = router;
