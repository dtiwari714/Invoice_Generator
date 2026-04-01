import React from 'react'
import Logo from './Logo'
import { Link } from 'react-router-dom'
import { SignedIn, SignedOut, useClerk, UserButton } from '@clerk/clerk-react';

export default function MenuBar() {
    const { openSignIn } = useClerk();

    const openLogin = () => {
        openSignIn({});
    }

    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top border-bottom"
             style={{ backdropFilter: "blur(10px)" }}>
             
            <div className="container py-2">

                {/* Brand */}
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <Logo />
                    <span
                        className="fw-bold fs-4 mx-2"
                        style={{
                            background: "linear-gradient(90deg,#0d6efd,#6f42c1)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent"
                        }}
                    >
                        QuickInvoice
                    </span>
                </Link>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Nav Links */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center gap-3">

                        <li className="nav-item">
                            <Link className="nav-link fw-medium modern-link" to="/">
                                Home
                            </Link>
                        </li>

                        <SignedIn>
                            <li className="nav-item">
                                <Link className="nav-link fw-medium modern-link" to="/dashboard">
                                    Dashboard
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link fw-medium modern-link" to="/generate">
                                    Generate
                                </Link>
                            </li>

                            <li className="nav-item">
                                <UserButton afterSignOutUrl="/" />
                            </li>
                        </SignedIn>

                        <SignedOut>
                            <li className="nav-item">
                                <button
                                    className="btn rounded-pill px-4 fw-semibold"
                                    style={{
                                        background: "linear-gradient(90deg,#0d6efd,#6f42c1)",
                                        color: "white",
                                        border: "none",
                                        transition: "0.3s"
                                    }}
                                    onClick={openLogin}
                                >
                                    Login / Sign Up
                                </button>
                            </li>
                        </SignedOut>

                    </ul>
                </div>
            </div>
        </nav>
    )
}