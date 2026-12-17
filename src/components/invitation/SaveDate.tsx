import React from "react";

export default function SaveDate() {
  return (
    <div
      className="art-save-date reveal-on-scroll"
      aria-label="Save the date: 1st and 2nd February 2027"
    >
      <p className="save-date-days">1st &amp; 2nd February</p>
      <div className="save-date-year-row">
        <span className="save-date-rule" aria-hidden="true" />
        <span className="save-date-year">2027</span>
        <span className="save-date-rule" aria-hidden="true" />
      </div>
    </div>
  );
}
