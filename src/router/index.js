import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import UserPage from '../pages/UserPage';
import QuestionPage from '../pages/QuestionPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/user" replace />} />
      <Route path="/user" element={<UserPage />} />
      <Route path="/question" element={<QuestionPage />} />
    </Routes>
  );
};

export default AppRoutes;