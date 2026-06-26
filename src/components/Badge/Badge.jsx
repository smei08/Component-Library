import { useState } from "react";
import "./Badge.css";
import classnames from "classnames";

export default function Badge({ children, color, variant }) {
  let variantClass = variant && `${variant}`;
  const allClasses = classnames("badge", variantClass, color);

  return <div className={allClasses}>{children}</div>;
}
