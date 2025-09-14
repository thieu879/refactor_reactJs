import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { UserAnswer, Course, Class, Subject, Test, Question } from "../interface/interface";
import { API_CONFIG } from "../config/api";

export const getCourses = createAsyncThunk<Course[]>(
  "course/getCourses",
  async () => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.COURSE}`);
    return response.data;
  }
);

export const getClasses = createAsyncThunk<Class[], number>(
  "course/getClasses",
  async (courseId: number) => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CLASS}?courseId=${courseId}`);
    return response.data;
  }
);

export const getTests = createAsyncThunk<Test[], number>(
  "course/getTests",
  async (subjectId: number) => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.TEST}?subjectId=${subjectId}`);    
    return response.data;
  }
);

export const getSubjects = createAsyncThunk<Subject[], number>(
  "course/getSubjects",
  async (classId: number) => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SUBJECT}?classId=${classId}`);
    return response.data;
  }
);

export const getQuestions = createAsyncThunk<Question[], number>(
  "course/getQuestions",
  async (testId: number) => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.QUESTION}?testId=${testId}`);
    return response.data;
  }
);

export const deleteCourse = createAsyncThunk<number, number>(
  "course/deleteCourse",
  async (courseId: number) => {
    await axios.delete(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.COURSE}/${courseId}`);
    return courseId;
  }
);

export const deleteClass = createAsyncThunk<number, number>(
  "course/deleteClass",
  async (classId: number) => {
    await axios.delete(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CLASS}/${classId}`);
    return classId;
  }
);

export const deleteSubject = createAsyncThunk<number, number>(
  "course/deleteSubject",
  async (subjectId: number) => {
    await axios.delete(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SUBJECT}/${subjectId}`);
    return subjectId;
  }
);

export const deleteTest = createAsyncThunk<number, number>(
  "course/deleteTest",
  async (testId: number) => {
    await axios.delete(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.TEST}/${testId}`);
    return testId;
  }
);

export const deleteQuestion = createAsyncThunk<number, number>(
  "course/deleteQuestion",
  async (questionId: number) => {
    await axios.delete(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.QUESTION}/${questionId}`);
    return questionId;
  }
);

export const addCourse = createAsyncThunk<Course, Partial<Course>>(
  "course/addCourse",
  async (course) => {
    const response = await axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.COURSE}`, course);
    return response.data;
  }
);

export const addClass = createAsyncThunk<Class, Partial<Class>>(
  "class/addClass",
  async (classItem) => {
    const response = await axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CLASS}`, classItem);
    return response.data;
  }
);
export const addSubject = createAsyncThunk<Subject, Partial<Subject>>(
  "subject/addSubject",
  async (subject) => {
    const response = await axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SUBJECT}`, subject);
    return response.data;
  }
);
export const addTest = createAsyncThunk<Test, Partial<Test>>(
  "test/addTest",
  async (test) => {
    const response = await axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.TEST}`, test);
    return response.data;
  }
);
export const addQuestion = createAsyncThunk<Question, Partial<Question>>(
  "question/addQuestion",
  async (question) => {
    const response = await axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.QUESTION}`, question);
    return response.data;
  }
);
export const saveUserAnswers = createAsyncThunk<UserAnswer, UserAnswer>(
  "course/saveUserAnswers",
  async (userAnswer: UserAnswer) => {
    const response = await axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER_ANSWER}`, userAnswer);
    return response.data;
  }
);
export const getUserAnswers = createAsyncThunk<UserAnswer[], number>(
  "course/getUserAnswers",
  async (userId: number) => { 
    const response = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER_ANSWER}?userId=${userId}`);
    return response.data;
  }
);