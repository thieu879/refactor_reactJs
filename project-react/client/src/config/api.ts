// API Configuration
export const API_CONFIG = {
  BASE_URL: 'http://localhost:8080',
  ENDPOINTS: {
    ACCOUNT: '/account',
    COURSE: '/course',
    CLASS: '/class',
    SUBJECT: '/subject',
    TEST: '/test',
    QUESTION: '/question',
    USER_ANSWER: '/userAnswer',
  },
} as const;

// Encryption key - should be moved to environment variables in production
export const ENCRYPTION_KEY = 'secret key 123';

// Firebase storage URLs - should be moved to environment variables
export const FIREBASE_STORAGE_URLS = {
  SLIDER_IMAGES: [
    "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/1.png?alt=media&token=ffcc70fa-45c7-4241-b9fe-dbf72388335e",
    "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/2.png?alt=media&token=89696a97-a474-4d5f-b5b4-6145dbf5e53e",
    "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/3.png?alt=media&token=d339e2c9-497c-4474-a993-2e27ab02082c"
  ],
  FEATURE_IMAGES: {
    PRIMARY: "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/feature1-removebg-preview.png?alt=media&token=3f026415-d231-495d-8c18-f6cd7465bd77",
    SECONDARY: "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/feature2-removebg-preview.png?alt=media&token=0b6ed2bb-7d88-4cf6-9091-1cf224bb5802",
    TERTIARY: "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/feature3-removebg-preview.png?alt=media&token=a50745cb-58cd-478a-89a4-ae3d096d09cb"
  },
  SMART_IMAGES: {
    SMART1: "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/smart1.png?alt=media&token=2c63d5a6-1ef2-4f6f-b85c-a4feb80e8abf",
    SMART3: "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/smart3.png?alt=media&token=fdd173ef-eabb-4042-858e-3b7cdd04b304"
  },
  LOGO: "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/Online_Academy-removebg-preview.png?alt=media&token=baa36f34-e6af-4771-b020-f383fb840ba5",
  BACKGROUND: "https://firebasestorage.googleapis.com/v0/b/test-e7b59.appspot.com/o/R.jpg?alt=media&token=62aae0f9-4d60-4854-bee2-cb08b60a0620"
} as const;
