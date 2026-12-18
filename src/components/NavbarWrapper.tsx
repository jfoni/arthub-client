"use client";

import React, { useState } from "react";
import Navbar, { NavbarUser } from "./Navbar";

export default function NavbarWrapper() {
  const [user, setUser] = useState<NavbarUser | null>(null);

  const handleLogout = () => {
    setUser(null);
  };

  return <Navbar user={user} onLogout={handleLogout} />;
}
