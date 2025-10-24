import React from "react";

const Header = () => {
  return (
    <header className="bg-black border-b shadow-sm">
      <div className="mx-auto max-w-5xl p-4 flex justify-between">
        <h1 className="text-xl font-bold text-white">Student Dashboard</h1>
        <span className="text-slate-600 text-sm">React js PLP week 3</span>
      </div>
    </header>
  );
};

export default Header;
