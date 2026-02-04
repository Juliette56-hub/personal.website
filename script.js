{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // Simple Mobile Navigation Toggle\
const navSlide = () => \{\
    const burger = document.querySelector('.burger');\
    const nav = document.querySelector('.nav-links');\
    \
    // In a real project, you would add a "nav-active" class in CSS \
    // to show/hide the menu on mobile.\
    burger.addEventListener('click', () => \{\
        alert("Mobile menu clicked! (Connect this to a CSS class for a full drawer effect)");\
    \});\
\}\
\
// Fade-in effect for sections on scroll\
const scrollAppear = () => \{\
    const sections = document.querySelectorAll('section');\
    const screenPosition = window.innerHeight / 1.3;\
\
    sections.forEach(section => \{\
        const sectionTop = section.getBoundingClientRect().top;\
        if (sectionTop < screenPosition) \{\
            section.style.opacity = "1";\
            section.style.transform = "translateY(0)";\
        \}\
    \});\
\}\
\
// Initialization\
document.addEventListener('DOMContentLoaded', () => \{\
    console.log("Portfolio Loaded: Juliette LE BAYON");\
    // Add logic here for scroll animations or form handling\
\});}