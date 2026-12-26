import React from "react";

export default function BrandMark({ className = "" }) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
    <rect x="1" y="1" width="62" height="62" rx="15" fill="#11152d" stroke="#777aff" strokeOpacity=".8"/>
    <path d="M10 43V21L22 33L34 21V43" stroke="#9fa8ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M51 22C48 19 43 19 40 22L34 28M34 38L39 43C43 47 51 44 53 40V33H45" stroke="#d4bcff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="53" cy="15" r="3" fill="#80c8ff" className="logo-node"/>
    <path d="M9 51H22M26 51H31" stroke="#777aff" strokeWidth="2" strokeLinecap="round"/>
  </svg>;
}
