import React from "react";
import "./Banner.css";
import {
  FaCircleCheck,
  FaTriangleExclamation,
  FaCircleXmark,
  FaCircleInfo,
} from "react-icons/fa6";

export default function Banner({ children, type, title }) {
  const iconType = {
    success: {
      icon: <FaCircleCheck />,
      color: "#34D399",
      titleColor: "#065F46",
    },
    warning: {
      icon: <FaTriangleExclamation />,
      color: "#FBBF24",
      titleColor: "#92400E",
    },
    error: {
      icon: <FaCircleXmark />,
      color: "#F87171",
      titleColor: "#92400E",
    },
    neutral: {
      icon: <FaCircleInfo />,
      color: "#60A5FA",
      titleColor: "#1E40AF",
    },
  };
  const bannerClass = `banner ${type}`;
  const textClass = `text ${type}`;
  return (
    <div className={bannerClass}>
      <div className="title-class">
        <span style={{ color: iconType[type].color }}>
          {iconType[type].icon}
        </span>
        <p style={{ color: iconType[type].titleColor }}>{title}</p>
      </div>
      {children && <span className={textClass}>{children}</span>}
    </div>
  );
}
