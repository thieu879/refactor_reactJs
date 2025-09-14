import React, { useState } from "react";
import Header from "../../../components/user/Header";
import Footer from "../../../components/user/Footer";
import "./home.css";
import { Link } from "react-router-dom";
import { FIREBASE_STORAGE_URLS } from "../../../config/api";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(false);
  const images = FIREBASE_STORAGE_URLS.SLIDER_IMAGES;

  const features = [
    {
      img: FIREBASE_STORAGE_URLS.FEATURE_IMAGES.PRIMARY,
      title: "Đề Thi Tiểu Học",
      description:
        "Ngân hàng câu hỏi đầy đủ các môn cấp 1 được trộn tạo đề theo cấu trúc phân loại giúp các em dễ dàng ôn tập online đề thi giữa học kỳ, thi học kỳ theo các chủ đề đã học.",
    },
    {
      img: FIREBASE_STORAGE_URLS.FEATURE_IMAGES.SECONDARY,
      title: "Đề Thi THCS",
      description:
        "Ngân hàng câu hỏi đầy đủ các môn cấp 2 được trộn tạo đề theo cấu trúc phân loại giúp các em dễ dàng ôn tập online đề thi giữa học kỳ, thi học kỳ theo các chủ đề đã học.",
    },
    {
      img: FIREBASE_STORAGE_URLS.FEATURE_IMAGES.TERTIARY,
      title: "Đề Thi THPT",
      description:
        "Ngân hàng câu hỏi đầy đủ các môn cấp 3 được trộn tạo đề theo cấu trúc phân loại giúp các em dễ dàng ôn tập online đề thi giữa học kỳ, thi học kỳ theo các chủ đề đã học.",
    },
  ];

  const handlePrev = () => {
    setFade(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? images.length - 1 : prevIndex - 1
      );
      setFade(false);
    }, 1000);
  };

  const handleNext = () => {
    setFade(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
      setFade(false);
    }, 1000);
  };

  return (
    <div>
      <Header />
      <div className="slider">
        <div className="image-container">
          <img
            className={`slider-image ${fade ? "fade-out" : "fade-in"}`}
            width="800px"
            src={images[currentIndex]}
            alt="slider"
          />
          <div className="icon-slider">
            <button
              onClick={handlePrev}
              className="slider-button"
              aria-label="Previous"
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <button
              onClick={handleNext}
              className="slider-button"
              aria-label="Next"
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
      <h1 className="main-title">Trắc Nghiệm Thi Online</h1>
      <h2 className="sub-title">Đa Dạng - Thông Minh - Chính Xác</h2>
      <div className="features-container">
        {features.map((feature, index) => (
          <Link to="">
            <div key={index} className="feature">
              <img width="150px" src={feature.img} alt={feature.title} />
              <div className="feature-title">{feature.title}</div>
              <div className="feature-description">{feature.description}</div>
            </div>
          </Link>
        ))}
      </div>
      <div className="smart-section">
        <h1 className="smart-title text-4xl text-center mb-8">
          Trắc Nghiệm Thông Minh
        </h1>
        <div className="smart-images flex justify-center items-center gap-8">
          <div className="w-[300px] flex flex-col justify-center items-center">
            <div className="bg-green-400 w-32 h-32 flex items-center justify-center rounded-full">
              <img
                src={FIREBASE_STORAGE_URLS.SMART_IMAGES.SMART1}
                alt="Smart Test 1"
                className="w-24 h-24"
              />
            </div>
            <h1 className="text-[25px]">Đa Dạng Nội Dung</h1>
            <p>
              Cung cấp đa dạng nội dung các câu hỏi trắc nghiệm thuộc nhiều lĩnh
              vực khác nhau
            </p>
          </div>
          <div className="bg-green-400 w-[100px] h-[5px]"></div>
          <div className="w-[300px] flex flex-col justify-center items-center">
            <div className="bg-green-400 w-32 h-32 flex items-center justify-center rounded-full"></div>
            <h1 className="text-[25px]">Ma trận câu hỏi</h1>
            <p>
              Hệ thống sẽ dựa vào ma trận câu hỏi phong phú để tự tổng hợp thành
              đề trắc nghiệm
            </p>
          </div>
          <div className="bg-green-400 w-[100px] h-[5px]"></div>
          <div className="w-[300px] flex flex-col justify-center items-center">
            <div className="bg-green-400 w-32 h-32 flex items-center justify-center rounded-full">
              <img
                src={FIREBASE_STORAGE_URLS.SMART_IMAGES.SMART3}
                alt="Smart Test 3"
                className="w-24 h-24"
              />
            </div>
            <h1 className="text-[25px]">Đáp án chi tiết</h1>
            <p>
              Sau khi hoàn thành bài kiểm tra trắc nghiệm hệ thống sẽ thông báo
              số điểm đạt được kèm lời giải chi tiết
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
