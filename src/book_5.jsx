import React, { useState, useEffect } from 'react';
import { Star, Users, BookOpen, Heart, Award, CheckCircle, CircleCheck, Rocket, Target, Shield, ArrowRight, Menu, X, Globe, Quote, Brain, ShoppingCart, Play, Building2, Fence, ChartCandlestick } from 'lucide-react';
import { Plus } from 'lucide-react';
import { Clock, RefreshCw, TrendingUp, BarChart3 } from 'lucide-react';
import { Building, Briefcase } from 'lucide-react';
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { HiOutlineLightBulb } from "react-icons/hi";
import { IoEaselOutline } from "react-icons/io5";
import { TbAlertTriangle } from "react-icons/tb";
import { MdMail } from "react-icons/md";

import backgroundImage from './assets/book5/background.png';
import logo from './assets/book5/logo.webp';
import book_img from './assets/book5/book_img.png';
import image2 from './assets/book5/image2.webp';
import image3 from './assets/book5/image3.webp';
import image4 from './assets/book5/what_you_learn.webp';
import image11 from './assets/book5/image11.png';
import image5 from './assets/book5/image5.png';
import image6 from './assets/img (14).webp';
import image7 from './assets/book5/image7.webp';
import image8 from './assets/img (15).webp';
import image9 from './assets/book5/image9.webp';
import image10 from './assets/book5/image10.jpg';
import image12 from './assets/Container (10).webp';
import image13 from './assets/book5/image13.webp';
import hero from './assets/hero.png';

import book from './assets/book5/book.png';
import download from './assets/book5/download.png';

// patner
import uber from './assets/book5/patner/uber.png';
import snapdeal from './assets/book5/patner/snapdeal.png';
import payu from './assets/book5/patner/payu.png';
import paytm from './assets/book5/patner/paytm.png';
import mobik from './assets/book5/patner/mobik.png';
import jugnoo from './assets/book5/patner/jugnoo.png';
import instamojo from './assets/book5/patner/instamojo.png';

// social media
import facebook from './assets/book5/social-media/facebook.png';
import twitter from './assets/book5/social-media/twitter.png';
import instagram from './assets/book5/social-media/insta.png';
import linkedin from './assets/book5/social-media/linkedin.png';
import youtube from './assets/book5/social-media/youtube.png';
import pinterest from './assets/book5/social-media/pintrest.png';
import quora from './assets/book5/social-media/quora.png';
import threads from './assets/book5/social-media/threads.png';

//photo gallery
import img1 from './assets/book5/photo-gallery/image1.webp';
import img2 from './assets/marquee/img (18).webp'
import img3 from './assets/marquee/img  (1).webp';
import img4 from './assets/book5/photo-gallery/image4.webp';
import img5 from './assets/book5/photo-gallery/image5.webp';
import img6 from './assets/marquee/img (14).webp';
import img7 from './assets/book5/photo-gallery/image7.webp';
import img8 from './assets/book5/photo-gallery/image8.webp';
import img9 from './assets/marquee/img (19).webp';
import img15 from './assets/marquee/img (15).webp';
import img16 from './assets/marquee/img (16).webp'
import img17 from './assets/marquee/img (17).webp'
import { useLocation } from 'react-router-dom';

export default function LandingPage() {
    const [openIndex, setOpenIndex] = useState(null);
    const [pricing, setPricing] = useState({ symbol: "$", amount: "4.99", discount: 9.99 });
    const [timeLeft, setTimeLeft] = useState({
        hours: 7,
        minutes: 30,
        seconds: 23
    });

    const location = useLocation();
  const params = new URLSearchParams(location.search);
  // 📌 GET VALUES
const reference = params.get("reference") || "direct";
const utm_source = params.get("utm_source") || sessionStorage.getItem("utm_source") || null;
const utm_medium = params.get("utm_medium") || sessionStorage.getItem("utm_medium") || null;
const utm_campaign = params.get("utm_campaign") || sessionStorage.getItem("utm_campaign") || null;
const utm_content = params.get("utm_content") || sessionStorage.getItem("utm_content") || null;

// 📌 STORE IN SESSION
sessionStorage.setItem("reference", reference);
if (utm_source) sessionStorage.setItem("utm_source", utm_source);
if (utm_medium) sessionStorage.setItem("utm_medium", utm_medium);
if (utm_campaign) sessionStorage.setItem("utm_campaign", utm_campaign);
if (utm_content) sessionStorage.setItem("utm_content", utm_content);

// use ref value
const ref = sessionStorage.getItem("reference") || "direct";

  // optional: store for later use
  sessionStorage.setItem("reference", reference);

    useEffect(() => {
        // Detect user location and set pricing
        fetch("https://ipapi.co/json/")
            .then((res) => res.json())
            .then((data) => {
                const country = data.country_code;
                if (country === "IN") setPricing({ symbol: "₹", amount: "99", discount: 199 });
                else if (country === "AE") setPricing({ symbol: "AED", amount: "9", discount: 19 });
                else setPricing({ symbol: "$", amount: "4.99", discount: 9.99 });
            })
            .catch(() => setPricing({ symbol: "$", amount: "4.99", discount: 9.99 }));

        // Countdown timer
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                let { hours, minutes, seconds } = prev;
                if (seconds > 0) seconds--;
                else if (minutes > 0) {
                    minutes--;
                    seconds = 59;
                } else if (hours > 0) {
                    hours--;
                    minutes = 59;
                    seconds = 59;
                }
                return { hours, minutes, seconds };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // useEffect(() => {
    //     const timer = setInterval(() => {
    //         setTimeLeft(prev => {
    //             let { hours, minutes, seconds } = prev;

    //             if (seconds > 0) {
    //                 seconds--;
    //             } else if (minutes > 0) {
    //                 minutes--;
    //                 seconds = 59;
    //             } else if (hours > 0) {
    //                 hours--;
    //                 minutes = 59;
    //                 seconds = 59;
    //             }

    //             return { hours, minutes, seconds };
    //         });
    //     }, 1000);

    //     return () => clearInterval(timer);
    // }, []);
const messages = [
  { text: "Limited Stock", icon: "🛒" },
  { text: "Fast Delivery", icon: "🚚" },
  { text: "Bestseller Book", icon: "⭐" },
  { text: "10,000+ Readers", icon: "📚" },
  { text: "Ships Worldwide", icon: "🌍" },
  { text: "Top Rated", icon: "🔥" },
  { text: "Entrepreneur's Pick", icon: "💼" },
  { text: "Instant eBook Access", icon: "⚡" }
];

const MarqueeContent = () => {
  return (
    <>
      {messages.map((item, index) => (
        <span
          key={index}
          className="inline-flex items-center text-yellow mx-6 font-medium hover:-translate-y-0.5  transition-transform whitespace-nowrap"
        >
          <span className="text-lg">{item.icon}</span>
          <span className="ml-2 font-semibold text-white">{item.text}</span>
        </span>
      ))}
    </>
  );
};
const CTA_BUTN = () => {
    return (
    <div className='flex flex-col sm:flex-row gap-4
 mb-4'>
                                <button onClick={() => (window.location.href = `/books/mdrp/checkout?type=hardcopy&reference=${ref}`)} className="cursor-pointer bg-[#7B4BB6] hover:bg-[#F9C646] border border-[#7B4BB6] text-white px-6 py-2 rounded-[8px] text-[17px] font-medium mb-2 sm:mb-0">
                                    <span style={{ animation: 'breathe 2s ease-in-out infinite', display: 'inline-block' }}>
                                        📘 Get Your Hard Copy Now
                                    </span>
                                </button>
                                <button onClick={() => (window.location.href = `/books/mdrp/checkout?type=ebook&reference=${ref}`)} className="cursor-pointer bg-[#7B4BB6] hover:bg-[#F9C646] border border-[#7B4BB6] text-white px-6 py-2 rounded-[8px] text-[17px] font-medium mb-2 sm:mb-0">
                                    <span style={{ animation: 'breathe 2s ease-in-out infinite', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                                        📥 Get Your Digital Copy Now
                                    </span>
                                </button>
                            </div>
    )
}
const CTA_BUTN2 = () => {
    return (
    <div className='flex flex-col sm:flex-row gap-4 mb-4 mt-15 justify-center'>
                               <button onClick={() => (window.location.href = `/books/mdrp/checkout?type=hardcopy&reference=${ref}`)} className="shadow-2xl cursor-pointer bg-[#7B4BB6] hover:bg-[#F9C646] border border-[#7B4BB6] text-white px-12 py-4 rounded-[8px] text-[17px] font-medium mx-2 lg:mx-0 mb-2 sm:mb-0">
                        <span style={{ animation: 'breathe 2s ease-in-out infinite', display: 'inline-block' }}>
                            📘 Get Your Hard Copy Now
                        </span>
                    </button>
                    <button onClick={() => (window.location.href = `/books/mdrp/checkout?type=ebook&reference=${ref}`)} className="shadow-2xl cursor-pointer bg-[#7B4BB6] hover:bg-[#F9C646] border border-[#7B4BB6] text-white px-12 py-4 rounded-[8px] text-[17px] font-medium mx-2 lg:mx-0 mb-2 sm:mb-0">
                        <span style={{ animation: 'breathe 2s ease-in-out infinite', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                            📥 Get Your Digital Copy Now
                        </span>
                    </button>
                            </div>
    )
}
    const sections = [
        {
            icon: Clock,
            title: "Foundation of Rental Wealth",
            items: [
                "Mindset of a $10M+ investor.",
                "Market research & identifying opportunities.",
                "Building rental wealth through smart strategies."
            ]
        },
        {
            icon: TrendingUp,
            title: "Maximising Returns & Reducing Risk",
            items: [
                "Tax optimisation & legal structuring.",
                "Mitigating tenant and market risks.",
                "Boosting property cash flow."
            ]
        },
        {
            icon: RefreshCw,
            title: "The BRRRR Method Simplified",
            items: [
                "Buy, Rehab, Rent, Refinance, Repeat.",
                "Real examples of successful portfolio scaling.",
                "Using leverage & minimal capital investment."
            ]
        },
        {
            icon: BarChart3,
            title: "Advanced Scaling Strategies",
            items: [
                "Team building & partnership models.",
                "Transitioning into commercial real estate.",
                "Legacy planning for generational wealth."
            ]
        }
    ];

    const audiences = [
        {
            icon: TrendingUp,
            title: "Aspiring Investors",
            description: "Who want to start their real estate journey with clarity and confidence."
        },
        {
            icon: Building,
            title: "Experienced Property Owners",
            description: "Looking to scale their holdings into multi-million-dollar portfolios."
        },
        {
            icon: Briefcase,
            title: "Professionals & Entrepreneurs",
            description: "Seeking to diversify wealth through stable, tax-efficient real estate investments."
        },
        {
            icon: Users,
            title: "Families & Legacy Builders",
            description: "Planning long-term wealth transfer and generational growth."
        }
    ];

    const chapters = [
        {
            number: '01',
            title: 'The Mindset of a $10M+ Investor',
            description: 'Transform the way you think about money, growth, and opportunity. This chapter dives deep into the habits, mindset, and psychology that separate average investors from those who build empires. Learn how to think long-term, embrace smart risks, and stay resilient through market ups and downs.'
        },
        {
            number: '02',
            title: 'The BRRRR Method Step-by-Step',
            description: 'Discover how to acquire rental properties with minimal upfront capital using the proven Buy, Rehab, Rent, Refinance, Repeat model. Dr. Mamata Jain breaks down each stage with clarity from identifying undervalued properties to refinancing for growth so you can build wealth faster and reinvest your profits strategically.'
        },
        {
            number: '03',
            title: 'Structuring Your Portfolio',
            description: 'Learn how to categorise and balance your portfolio for stability and scale. This chapter explains how to align your investments across cash-flow properties, appreciation assets, and hybrid models helping you minimise risks while maximising overall returns.'
        },
        {
            number: '04',
            title: 'Financing & Capital Sourcing',
            description: 'Understand the art of leveraging “other people’s money” to expand faster. Explore creative financing strategies, from private lending and equity partnerships to institutional funding, and learn how to present deals professionally to attract investors confidently.'
        },
        {
            number: '05',
            title: 'Tax Optimisation & Risk Management',
            description: 'Protect your profits like a pro. This section covers everything from depreciation benefits and 1031 exchanges to structuring through LLCs and trusts. You’ll also learn how to shield your portfolio from common pitfalls like tenant issues, maintenance costs, and market volatility.'
        },
        {
            number: '06',
            title: 'Legacy Planning & Wealth Transfer',
            description: 'Shift from wealth creation to wealth preservation. Discover how to build an enduring real estate legacy through estate planning, succession structures, and smart legal frameworks ensuring your wealth continues to grow and benefit future generations.'
        }
    ];

    const faqs = [
  {
    question: "What is Million-Dollar Rental Profits Simplified about?",
    answer:
      "Million-Dollar Rental Profits Simplified is a practical guide to building sustainable and high-performing rental income streams. The book breaks down proven rental strategies, cash flow optimisation techniques, and long-term wealth-building principles in a clear, easy-to-understand manner, making complex real estate concepts accessible to everyone."
  },
  {
    question: "Who should read this book?",
    answer:
      "This book is ideal for aspiring and experienced real estate investors, rental property owners, professionals seeking passive income, and anyone looking to create long-term wealth through rentals. Whether you’re just starting out or scaling an existing portfolio, the book offers valuable insights for every stage."
  },
  {
    question: "Do I need prior real estate experience to understand this book?",
    answer:
      "No prior real estate experience is required. The book is written in a beginner-friendly way, explaining concepts step by step, while still offering advanced insights that experienced investors can apply immediately."
  },
  {
    question: "What makes this book different from other real estate guides?",
    answer:
      "Unlike generic real estate books, this guide focuses on simplified, real-world rental profit strategies that are practical and actionable. It avoids unnecessary jargon and emphasizes proven frameworks, real-life examples, and clarity, making it easy to implement what you learn."
  },
  {
    question: "Does the book focus only on the Dubai market?",
    answer:
      "No, While the book may include examples relevant to specific markets, the strategies and principles discussed are globally applicable. Readers from different countries can adapt the insights to their local real estate markets."
  },
  {
    question: "What will I gain after reading this book?",
    answer:
      "After reading this book, you’ll gain a clear understanding of how to identify profitable rental opportunities, increase cash flow, manage risks, and build a sustainable rental portfolio. You’ll also develop the confidence to make smarter real estate decisions with a long-term wealth mindset."
  },
  {
    question: "Are there bonuses included with the book?",
    answer:
      "Yes, readers may receive exclusive bonuses such as practical checklists, frameworks, or additional resources designed to help implement the strategies discussed in the book and accelerate results."
  }
];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const links = [
        {
            id: 1,
            link: "About the Book",
            src: "#about-book"
        },
        {
            id: 2,
            link: "About the Author",
            src: "#about-author"
        },
        {
            id: 3,
            link: "Reader Reviews",
            src: "#reader-reviews"
        },
        {
            id: 4,
            link: "FAQs",
            src: "#faqs"
        },


    ]
const mdTestimonials = [
  {
    name: "Ramesh Patel",
    city: "Mumbai",
    text: "I always thought real estate investing was too complicated for me, but Dr. Mamata Jain’s book made it simple. She explains everything in a clear, actionable way that anyone can follow. Thanks to her guidance, I’m now on track to build a $5 million portfolio. I feel more confident and excited about my investment journey.",
  },
  {
    name: "Priya Sharma",
    city: "Delhi",
    text: "The BRRRR method (Buy, Rehab, Rent, Refinance, Repeat) is a game-changer! This book helped me understand how to acquire properties with minimal upfront capital, which is exactly what I needed. I used to worry about draining my savings, but now I know how to leverage other resources. I can’t wait to see how my investments grow.",
  },
  {
    name: "Arvind Kumar",
    city: "Bengaluru",
    text: "I have been in real estate for years, but this book helped me see the bigger picture. Dr. Mamata Jain’s tax strategies, such as depreciation and structuring ownership through LLCs, have been invaluable. I have already applied some of these tactics and have seen a significant improvement in my portfolio’s performance. The capital management tips alone were worth the price of the book.",
  },
  {
    name: "Neha Desai",
    city: "Ahmedabad",
    text: "Dr. Mamata Jain’s approach is practical and easy to follow. She presents real estate strategies in a way that’s not overwhelming but still very effective. I started implementing her advice immediately, and I have already seen positive results in my portfolio, including better cash flow. I highly recommend this book to anyone serious about real estate investing.",
  },
  {
    name: "Sanjay Verma",
    city: "Chennai",
    text: "What I love most about this book is the real-world case studies. Learning from successful investors like Jessie Lang made me realise that building a multi-million-dollar portfolio is possible with the right strategy and mindset. The lessons from these case studies have given me the confidence to take my portfolio to the next level and aim for bigger investments.",
  },
];
    return (
        <div className="min-h-screen bg-white">
            <style jsx>{`
                .marquee {
                --marquee-duration: 12s; 
                }

                .marquee-track {
                display: inline-flex;
                align-items: center;
                gap: 0;             
                animation: marquee var(--marquee-duration) linear infinite;
                }

                .marquee-item {
                padding-right: 1rem;   
                }

                @keyframes marquee {
                0%   { transform: translateX(0); }
                100% { transform: translateX(-50%); }
                }

                .marquee-track:hover {
                animation-play-state: paused;
                }
                .font-ibmplex {
    font-family: "IBM Plex Serif", serif;
    letter-spacing: 2px;   /* Adjust spacing here */
}

                .gallery-slide-left {
                    animation: slideLeft 20s linear infinite;
                }

                .gallery-slide-right {
                    animation: slideRight 20s linear infinite;
                }

                @keyframes slideLeft {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }

                @keyframes slideRight {
                    0% { transform: translateX(-50%); }
                    100% { transform: translateX(0); }
                }

                .gallery-slide-left:hover,
                .gallery-slide-right:hover {
                    animation-play-state: paused;
                }
                `}
            </style>
            <style>{`
                @keyframes breathe {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.15); }
                }
            `}</style>



            {/* Navigation */}
            <div className="flex items-center bg-[#7B4BB6] gap-2 text-[14px] sm:text-[16px] md:text-[18px] font-medium overflow-hidden py-2 ">
  <div className="animate-marquee inline-flex whitespace-nowrap">
    {[...Array(3)].map((_, i) => (
      <MarqueeContent key={i} />
    ))}
  </div>
  
  <style>{`
    @keyframes marquee {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-33.333%);
      }
    }

    .animate-marquee {
      animation: marquee 25s linear infinite;
    }

    .animate-marquee:hover {
      animation-play-state: paused;
    }
  `}</style>
</div>
            {/* Hero Section */}
            <section className="bg-white pt-5 sm:pt-0 text-black py-0 pl-2 sm:pl-22 relative">
                {/* Background Image */}
                <div
                    className="absolute inset-0 opacity-100"
                    style={{
                        backgroundImage: `url(${backgroundImage})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                    }}
                ></div>

                {/* Content */}
                <div className="container mx-auto relative z-10">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div className='px-5 sm:px-0'>
                            <h1 className="font-ibmplex text-[35px] sm:text-[50px] font-semibold mb-6 leading-tight">
                                Build <span className='text-[#7B4BB6]'> Predictable Wealth </span> That Lasts For Generations
                            </h1>
                            <p className="text-[18px] mb-8 text-black">
                                Discover Proven Real Estate Strategies Used By Family Offices To Create Stable Income, Preserve Capital, And Build A Lasting Legacy.
                            </p>
                            <CTA_BUTN />
                            <div className='flex flex-col sm:flex-row gap-4
 mt-10'>
                                <div className='bg-[#7B4BB61A] text-[#7B4BB6] text-[16px] py-3 px-6 rounded-[8px] flex items-center justify-center gap-2'> <TrendingUp className='w-4 h-4' /> Top Rated</div>
                                <div className='bg-[#7B4BB61A] text-[#7B4BB6] text-[16px] py-3 px-6 rounded-[8px] flex items-center justify-center gap-2'><BookOpen className='w-4 h-4' />Proven Methods</div>
                                <div className='bg-[#7B4BB61A] text-[#7B4BB6] text-[16px] py-3 px-6 rounded-[8px] flex items-center justify-center gap-2'><CheckCircle className='w-4 h-4' />Verified Results</div>
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <div className="relative">
                                {/* Desktop Image */}
                                <img loading="lazy" 
                                    src={image12}
                                    alt="Book Cover"
                                    className="hidden md:block w-full h-auto"
                                />

                                {/* Mobile Image */}
                                <img loading="lazy" 
                                    src={hero}
                                    alt="Book Cover"
                                    className="block md:hidden w-full h-auto"
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            {/* <section id='about-book' className="bg-[#7B4BB6] text-white py-5 shadow-2xl">
                <div className="font-ibmplex text-[30px] font-bold text-center mb-4">
                    Dr. Mamata Dhiraj Jain Worked With
                </div>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-4 md:grid-cols-7 sm:flex sm:justify-center gap-2 sm:gap-4 text-center">
                        <div>
                            <img loading="lazy"  src={uber} alt="Uber" className="mx-auto mb-2 h-15" />
                        </div>
                        <div>
                            <img loading="lazy"  src={snapdeal} alt="Snapdeal" className="mx-auto mb-2 h-15" />
                        </div>
                        <div>
                            <img loading="lazy"  src={payu} alt="PayU" className="mx-auto mb-2 h-15" />
                        </div>
                        <div>
                            <img loading="lazy"  src={paytm} alt="Paytm" className="mx-auto mb-2 h-15" />
                        </div>
                        <div>
                            <img loading="lazy"  src={mobik} alt="Mobik" className="mx-auto mb-2 h-15" />
                        </div>
                        <div>
                            <img loading="lazy"  src={instamojo} alt="Instamojo" className="mx-auto mb-2 h-15" />
                        </div>
                        <div>
                            <img loading="lazy"  src={jugnoo} alt="Jugnoo" className="mx-auto mb-2 h-15" />
                        </div>
                    </div>
                </div>
            </section> */}

            {/* Personalized Book Section */}
            <section  className="relative py-10 px-3 sm:px-20 overflow-hidden">
                {/* Purple gradient background - centered */}
                <div className="absolute inset-0 flex items-start justify-center">
                    <div className="w-150 rounded-full max-w-2xl h-150 bg-gradient-to-b from-purple-200 via-purple-100 to-transparent opacity-50 blur-2xl"></div>
                </div>
                <div className="container mx-auto pt-5 px-4 relative z-10">
                    <div className="max-w-6xl mx-auto text-center mb-4 lg:mb-22">
                        <h2 className="max-w-6xl text-black font-ibmplex text-[35px] sm:text-[50px] font-bold mb-6 leading-tight">
                            What is <span className='text-[#7B4BB6]'>Million-Dollar Rental Profits Simplified Book</span> All About?
                        </h2>
                        <p className="text-[18px] text-black max-w-4xl mx-auto text-justify lg:text-center">
                            A step-by-step blueprint by Dr. Mamata Dhiraj Jain that simplifies the path to building a $10M+ real estate portfolio through proven rental models, smart financing, and tax-optimised wealth strategies.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-center items-center">
                        <div className="flex justify-start mb-5 sm:mb-0 w-[100%] sm:w-[45%]">
                            <img loading="lazy" 
                                src={image2}
                                alt="Personalized Book"
                                className="rounded-lg shadow-xl w-[380px] md:w-[420px] lg:w-[450px]"
                            />
                        </div>
                        <div className="space-y-5 text-black w-[100%] sm:w-[55%]">
                            <div className="flex items-start space-x-4 bg-[#7B4BB61A]  border border-[#7B4BB633] px-4 py-3 rounded-lg">
                                <div className="bg-[#7B4BB6] text-white rounded-full p-3 flex-shrink-0">
                                    <BookOpen size={24} />
                                </div>
                                <div>
                                    <h3 className="font-ibmplex text-[19px] font-medium mb-1">Proven Framework</h3>
                                    <p className="text-[16px] text-[#000000CC]">Learn how to build and scale a $10M+ real estate portfolio using simple, actionable models.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4 bg-[#7B4BB61A]  border border-[#7B4BB633] px-4 py-3 rounded-lg">
                                <div className="bg-[#7B4BB6] text-white rounded-full p-3 flex-shrink-0">
                                    <CircleCheck size={24} />
                                </div>
                                <div>
                                    <h3 className="font-ibmplex text-[19px] font-medium mb-1">Smart Investing</h3>
                                    <p className="text-[16px] text-[#000000CC]">Master the BRRRR method (Buy, Rehab, Rent, Refinance, Repeat) to acquire properties and grow wealth with minimal upfront capital.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4 bg-[#7B4BB61A]  border border-[#7B4BB633] px-4 py-3 rounded-lg">
                                <div className="bg-[#7B4BB6] text-white rounded-full p-3 flex-shrink-0">
                                    <Shield size={24} />
                                </div>
                                <div>
                                    <h3 className="font-ibmplex text-[19px] font-medium mb-1">Wealth Protection</h3>
                                    <p className="text-[16px] text-[#000000CC]">Discover tax optimisation, risk management, and portfolio structuring for long-term success.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4 bg-[#7B4BB61A]  border border-[#7B4BB633] px-4 py-3 rounded-lg">
                                <div className="bg-[#7B4BB6] text-white rounded-full p-3 flex-shrink-0">
                                    <Target size={24} />
                                </div>
                                <div>
                                    <h3 className="font-ibmplex text-[19px] font-medium mb-1">Real Results</h3>
                                    <p className="text-[16px] text-[#000000CC]">Get inspired by real investors who turned their rental portfolios into multi-million-dollar empires.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <CTA_BUTN2 />
            </section>

            {/* Meet The Person Behind The Book */}
            <section id='about-author' className="py-10 mb-10 bg-white px-3 sm:px-15">
                <div className="container mx-auto px-3">
                    <div className="flex flex-col sm:flex-row justify-between items-center">
                        <div className="space-y-6 w-[100%] sm:w-[55%] mb-5 sm:mb-0">
                            <div className='max-w-xl'>
                                <h2 className="text-black font-ibmplex text-[35px] sm:text-[50px] text-center lg:text-left font-bold mb-6 leading-tight">Meet The <span className='text-[#7B4BB6]'>Visionary </span> Behind The Book
                                </h2>
                            </div>
                            <h3 className="text-[28px] font-bold text-[#7B4BB6]">Dr. Mamata Dhiraj Jain</h3>
                            <ul className='list-disc pl-6 space-y-2 text-[20px] text-black text-justify'>
                                <li>She is a <strong>author, businesswoman, speaker and philanthropist, </strong>recognised for her pioneering work in Dubai’s real estate market. 
</li>
                                <li>As the managing director of <strong><span className="font-nunito font-bold">1XL</span></strong>, she leads sustainable, technology-driven projects. Her journey from humble beginnings to a prominent leader in the competitive Dubai market reflects her resilience, entrepreneurial spirit, and dedication to innovation.
</li>
                                <li>A TEDx Speaker, Dr. Mamata has been honoured with several prestigious awards, including the Iconic Power Couple of the UAE by India Today Group, the NewsX Shakti Award 2025, and the ET Indo Global Leader Award 2025.
</li>
                            </ul>
                        </div>
                        <div className="flex justify-center px-2 mr-0 sm:mr-10 mb-5 sm:mb-0">
                            <img loading="lazy" 
                                src={image3}
                                alt="Author"
                                className="w-[350px]"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Beyond the Book: A Legacy of Impact */}
            <section className="bg-[#7B4BB6] py-6 px-5 lg:px-60">
                <center className="lg:text-[40px] text-[35px] text-[#F9C646]">
                    Beyond the Book: A Legacy of Impact
                </center>
                <center className="lg:text-[22px] text-[20px] text-white mt-5 text-justify">
                    Dr. Mamata Dhiraj Jain has been recognised for her academic excellence
                    and pioneering innovations in real estate. She earned her{" "}
                    <span className="text-[#F9C646] font-semibold">PhD in 2025 </span>
                    for groundbreaking research on FDI and Dubai’s Property Market
                    Evolution, establishing her as a thought leader in the industry.
                    <span className="text-[#F9C646] font-semibold"> Through <span className="font-nunito font-bold">1XL</span> Infra, </span> she holds
                    <span className="text-[#F9C646] font-semibold"> six patents</span> from which two are approved and four are pending for sustainable urban spaces, aiming to transform real estate with eco-friendly solutions that empower communities. Beyond business, her vision extends to the{" "}
                    <span className="text-[#F9C646] font-semibold">Jainam Jivika Foundation (JJF), </span>
                     where she works for social welfare, education, healthcare and environmental sustainability.

                </center>
                <center className="lg:text-[22px] text-[20px] text-white font-bold mt-5">
                    Follow her journey and insights on @MamataJain<span className="font-nunito font-bold">1XL</span>
                </center>
                <center className="flex flex-wrap justify-center gap-2 lg:gap-5 mt-10">
                    <a
                        href="https://www.instagram.com/mamatajain1xl/"
                        className="relative group w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Instagram"
                        target="blank"
                    >
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                            Instagram
                        </span>
                        <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                    </a>

                    <a
                        href="https://www.linkedin.com/company/mamatajain1xl/"
                        className="relative group w-8 h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="LinkedIn"
                        target="blank"
                    >
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                            LinkedIn
                        </span>
                        <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                    </a>

                    <a
                        href="https://www.facebook.com/MamataJain1XL/"
                        className="relative group w-8 h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Facebook"
                        target="blank"
                    >
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                            Facebook
                        </span>
                        <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                    </a>

                    <a
                        href="https://www.youtube.com/@MamataJain1XL"
                        className="relative group w-8 h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="YouTube"
                        target="blank"
                    >
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                            YouTube
                        </span>
                        <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                        </svg>
                    </a>

                    <a
                        href="https://x.com/mamatajain1xl"
                        className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="X"
                        target="blank"
                    >
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                            X
                        </span>
                        <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                    </a>

                    <a
                        href="https://www.threads.com/@mamatajain1xl"
                        className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Threads"
                        target="blank"
                    >
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                            Threads
                        </span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="30"
                            height="30"
                            viewBox="0 0 16 16"
                        >
                            <path
                                fill="#fff"
                                d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                            />
                        </svg>
                    </a>



                    <a
                        href="https://www.pinterest.com/mamatajain1xl/"
                        className="relative group w-8 h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Pinterest"
                        target="blank"
                    >
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                            Pinterest
                        </span>
                        <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                            <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                        </svg>
                    </a>
                </center>
            </section>

            {/* Photo Gallery */}
            <section className="py-10 bg-white overflow-hidden">
                {/* Top row - slides left */}
                <div className='flex gap-5 mb-8'>
                    <div className='gallery-slide-left flex gap-5'>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img1} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img2} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img3} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img4} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img5} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        {/* Duplicate for seamless loop */}
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img1} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img2} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img3} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img4} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img5} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                    </div>
                </div>

                {/* Bottom row - slides right */}
                <div className='flex gap-5'>
                    <div className='gallery-slide-right flex gap-5'>
                        {/* <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img5} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div> */}
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img6} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img7} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img8} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img9} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        {/* Duplicate for seamless loop */}
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img15} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img6} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img16} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                        {/* <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img8} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div> */}
                        <div className='flex-shrink-0'>
                            <img loading="lazy"  src={img17} className='w-[300px] h-[200px] rounded-lg object-cover' />
                        </div>
                    </div>
                </div>
                <CTA_BUTN2 />
            </section>

            {/* What Lovers Are Saying */}
            <section id="reader-reviews" className="relative py-16 px-3 sm:px-8 bg-white overflow-hidden">
                {/* Purple gradient background - centered */}
                <div className="absolute inset-0 flex items-start justify-center">
                    <div className="w-150 rounded-full max-w-2xl h-150 bg-gradient-to-b from-purple-200 via-purple-100 to-transparent opacity-50 blur-2xl"></div>
                </div>
                <div className="container mx-auto px-4 max-w-7xl relative z-10">
                    <h2 className="text-[#000] font-ibmplex text-center text-[35px] sm:text-[50px] font-bold leading-tight">
                        What Readers Are Saying About
                    </h2>
                    <h2 className="text-[#7B4BB6] font-ibmplex text-center text-[35px] sm:text-[50px] font-bold mb-2 leading-tight">
                        Million-Dollar Rental Profits Simplified Book
                    </h2>
                    <p className="text-[18px] text-black max-w-2xl text-center mx-auto mb-20">
                        Real stories from investors who turned Dr. Mamata Jain’s strategies into lasting wealth and financial freedom.
                    </p>
                   {/* Desktop Layout */}
<div className="hidden md:grid grid-cols-2 px-0 lg:px-12 gap-8">

  {mdTestimonials.slice(0, 4).map((t, i) => (
    <div key={i} className="bg-white shadow-lg border border-gray-200 p-8 rounded-xl relative">
      <div className="absolute -top-6 -left-6 w-9 h-9 bg-[#7B4BB6] rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10">
        <Quote className="w-4 h-4" />
      </div>

      <h3 className="text-black font-bold text-[20px]">{t.name}</h3>
      <p className="text-black text-[16px] mb-2">{t.city}</p>

      <div className="flex mt-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="fill-yellow-400 text-yellow-400" size={16} />
        ))}
      </div>

      <p className="text-black text-[18px] leading-relaxed text-justify">
        “{t.text}”
      </p>
    </div>
  ))}

  {/* Centered last testimonial */}
  <div className="col-span-2 flex justify-center mt-6">
    <div className="bg-white shadow-lg border border-gray-200 p-8 rounded-xl relative max-w-xl">
      <div className="absolute -top-6 -left-6 w-9 h-9 bg-[#7B4BB6] rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10">
        <Quote className="w-4 h-4" />
      </div>

      <h3 className="text-black font-bold text-[20px]">
        {mdTestimonials[4].name}
      </h3>
      <p className="text-black text-[16px] mb-2">
        {mdTestimonials[4].city}
      </p>

      <div className="flex mt-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="fill-yellow-400 text-yellow-400" size={16} />
        ))}
      </div>

      <p className="text-black text-[18px] leading-relaxed text-justify">
        “{mdTestimonials[4].text}”
      </p>
    </div>
  </div>

</div>


{/* Mobile Auto Sliding Testimonials */}
<div className="md:hidden overflow-hidden mt-6">
  <div className="flex items-stretch w-max animate-marquee pause-on-hover gap-4">

    {[...mdTestimonials, ...mdTestimonials].map((t, i) => (
      <div key={i} className="min-w-[85vw] max-w-[85vw] flex">
        <div className="bg-white shadow-lg border border-gray-200 p-6 rounded-xl relative flex flex-col h-full">

          {/* <div className="absolute -top-4 -left-4 w-8 h-8 bg-[#7B4BB6] rounded-full flex items-center justify-center text-white shadow-lg">
            <Quote className="w-3 h-3" />
          </div> */}

          <div className="mb-4">
            <h3 className="font-bold text-black">{t.name}</h3>
            <p className="text-black text-sm">{t.city}</p>

            <div className="flex mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="fill-yellow-400 text-yellow-400" size={14} />
              ))}
            </div>
          </div>

          <p className="text-black text-sm leading-relaxed text-justify flex-grow">
            “{t.text}”
          </p>

        </div>
      </div>
    ))}

  </div>
</div>

                </div>

               <CTA_BUTN2 />
            </section>

            {/* What You Will Learn */}
            <section className=" px-3 sm:px-15">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-[#000] font-ibmplex text-center text-[35px] sm:text-[50px] font-bold  leading-tight">
                            What You Will Learn in
                        </h2>
                        {/* <h2 className="text-[#7B4BB6] font-ibmplex text-center text-[50px] font-bold mb-6 leading-tight">
                            Million-Dollar Rental Profits Simplified Book
                        </h2> */}
                        <h2 className="text-[#7B4BB6] font-ibmplex text-center text-[35px] sm:text-[50px] font-bold mb-6 leading-tight tracking-[0.03em]">
                            Million-Dollar Rental Profits Simplified Book
                        </h2>


                        <p className="text-black text-[18px] max-w-2xl mx-auto leading-relaxed">
                            Essential strategies, systems, and secrets to scale your real estate portfolio and maximise long-term rental wealth.
                        </p>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid lg:grid-cols-3 items-start">
                        {/* Left Column */}
                        <div className="space-y-8 z-5">
                            <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#7B4BB6] border-t-4 border-[#7B4BB6] hover:shadow-xl transition-shadow lg:h-60">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-[#7B4BB6] p-3 rounded-xl">
                                        <Brain className="text-white" size={24} />
                                    </div>
                                    <h3 className="font-bold font-ibmplex text-[18px] text-gray-900">
                                        {sections[0].title}
                                    </h3>
                                </div>
                                <ul className="space-y-3">
                                    {sections[0].items.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-black text-[16px]">
                                            <span className="text-black">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#7B4BB6] border-t-4 border-[#7B4BB6] hover:shadow-xl transition-shadow lg:h-60">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-[#7B4BB6] p-3 rounded-xl">
                                        <TrendingUp className="text-white" size={24} />
                                    </div>
                                    <h3 className="font-ibmplex font-bold text-[18px] text-gray-900">
                                        {sections[1].title}
                                    </h3>
                                </div>
                                <ul className="space-y-3">
                                    {sections[1].items.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-black text-[16px]">
                                            <span className="text-black">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Center - Book Image */}
                        <div className="lg:-ml-40 lg:-mt-30 flex justify-center items-start w-full lg:w-180">
                            <img loading="lazy"  src={image13} alt="What You Will Learn" className="w-full lg:w-180" />
                        </div>

                        {/* Right Column */}
                        <div className="space-y-8">
                            <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#7B4BB6] border-t-4 border-[#7B4BB6] hover:shadow-xl transition-shadow lg:h-60">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-[#7B4BB6] p-3 rounded-xl">
                                        <RefreshCw className="text-white" size={24} />
                                    </div>
                                    <h3 className="font-ibmplex font-bold text-[18px] text-gray-900">
                                        {sections[2].title}
                                    </h3>
                                </div>
                                <ul className="space-y-3">
                                    {sections[2].items.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-black text-[16px]">
                                            <span className="text-black">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#7B4BB6] border-t-4 border-[#7B4BB6] hover:shadow-xl transition-shadow lg:h-60">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-[#7B4BB6] p-3 rounded-xl">
                                        <Rocket className="text-white" size={24} />
                                    </div>
                                    <h3 className="font-ibmplex font-bold text-[18px] text-gray-900">
                                        {sections[3].title}
                                    </h3>
                                </div>
                                <ul className="space-y-3">
                                    {sections[3].items.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-black text-[16px]">
                                            <span className="text-black">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section - Duplicate for mobile/smaller screens */}
                    <div className="lg:-mt-15 mt-8 bg-white rounded-2xl p-6 shadow-lg border border-[#7B4BB6] border-t-4 border-[#7B4BB6] max-w-sm mx-auto">
                        <div className="font-ibmplex flex items-center gap-3 mb-4">
                            <div className="bg-[#7B4BB6] p-3 rounded-xl">
                                <ChartCandlestick className="text-white" size={24} />
                            </div>
                            <h3 className="font-bold text-[18px] text-gray-900">
                                Mastering Financing & Capital Sourcing
                            </h3>
                        </div>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2 text-gray-700 text-[16px]">
                                <span className="text-black">•</span>
                                <span>Use creative funding to expand faster.</span>
                            </li>
                            <li className="flex items-start gap-2 text-gray-700 text-[16px]">
                                <span className="text-black">•</span>
                                <span>Leverage equity and partnerships for growth.</span>
                            </li>
                            <li className="flex items-start gap-2 text-gray-700 text-[16px]">
                                <span className="text-black">•</span>
                                <span>Attract and manage sustainable capital.</span>
                            </li>
                        </ul>
                    </div>
                </div>

            <CTA_BUTN2 />
            </section>

            <div className='relative'>
                {/* Purple gradient background - centered */}
                <div className="absolute inset-0 flex items-start justify-center">
                    <div className="w-180 rounded-full max-w-2xl h-180 bg-gradient-to-b from-purple-200 via-purple-100 to-transparent opacity-60 blur-2xl"></div>
                </div>
            </div>

            {/* Who is Million-Dollar Rental Profits Simplified Book For? */}
            <section className="relative py-18 px-4 sm:px-35 overflow-hidden">

                <div className="max-w-4xl mx-auto relative z-10">
                    {/* Header */}
                    <div className="text-center">
                        <h2 className="text-[#000] font-ibmplex text-center text-[35px] sm:text-[50px] font-bold  leading-tight">
                            <span className="text-black">Who is </span>
                            <span className="text-[#7B4BB6]">Million-Dollar Rental Profits Simplified</span>
                            <span className="text-black"> Book For?</span>
                        </h2>
                        <p className="text-black text-[18px] max-w-3xl mx-auto py-12">
                            Designed for investors, professionals, and wealth builders ready to scale their real estate journey to the next level.
                        </p>
                    </div>

                    {/* Grid Layout */}
                    <div className="relative">
                        <div className="grid md:grid-cols-2 gap-8 sm:gap-38 mb-8">
                            {/* Top Left */}
                          <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border-t-1 border-[#7B4BB6]">
    <div className="w-14 h-14 rounded-full bg-[#7B4BB61A] flex items-center justify-center mb-4">
        <Building2 className="text-[#7B4BB6]" size={24} />
    </div>
    <h3 className="font-ibmplex text-[20px] font-medium text-black mb-3">
        {audiences[0].title}
    </h3>
    <p className="text-black font-regular text-[16px] leading-relaxed">
        {audiences[0].description}
    </p>
</div>

                            {/* Top Right */}
                            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border-t-1 border-[#7B4BB6]">
                                <div className="w-14 h-14 rounded-full bg-[#7B4BB61A] flex items-center justify-center mb-4">

                                    <svg width="31" height="29" viewBox="0 0 31 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5.11523 12.1826H5.91211L8.69922 16.5303L9.8457 18.3184L10.0762 16.207L10.3262 13.917L10.5615 16.1807L10.7822 18.3047L11.9385 16.5098L14.7246 12.1826H15.3467C17.745 12.1829 19.7127 14.1408 19.7129 16.542V28.25H17.6338V17.5732C17.6338 17.2452 17.5219 16.9124 17.2656 16.6611C17.0434 16.4433 16.7638 16.3367 16.4863 16.3135L16.3672 16.3086C16.0407 16.3086 15.7086 16.4191 15.457 16.6738C15.207 16.927 15.1016 17.2565 15.1016 17.5732V28.25H5.34961V17.5732C5.34961 17.2566 5.24761 16.9217 4.99023 16.665C4.76538 16.441 4.48149 16.3363 4.20312 16.3135L4.08398 16.3086C3.75773 16.3086 3.42485 16.4181 3.17285 16.6729C2.92224 16.9262 2.81739 17.2564 2.81738 17.5732V18.3232H2.82812V28.25H0.75V16.542C0.750161 14.1494 2.70907 12.1826 5.11523 12.1826ZM27.9131 0.75V1.61035H30.25V12.3984H27.8135V9.81738H24.5908V12.3984H22.1543V1.61035H24.6152V0.75H27.9131ZM10.165 2.99414C12.0138 2.99427 13.5096 4.4898 13.5098 6.33301C13.5098 8.17773 12.0138 9.6737 10.165 9.67383C8.31759 9.67383 6.82129 8.17796 6.82129 6.33301C6.82145 4.48957 8.31755 2.99414 10.165 2.99414ZM22.2539 9.47461H30.1504V1.70801H22.2539V9.47461Z" stroke="#7B4BB6" stroke-width="1.5" />
                                    </svg>

                                </div>
                                <h3 className="font-ibmplex text-[20px] font-medium text-black  mb-3">
                                    {audiences[1].title}
                                </h3>
                                <p className="text-black text-[16px] font-regular leading-relaxed">
                                    {audiences[1].description}
                                </p>
                            </div>
                        </div>

                        {/* Center Book Image */}
                        <div className="flex justify-center my-1 sm:-my-24 relative z-10">
                            <img loading="lazy"  src={image4} alt="What You Will Learn" className="w-52 md:w-40 lg:w-48" />
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 sm:gap-38 mt-8 ">
                            {/* Bottom Left */}
                            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border-t-1 border-[#7B4BB6]">
                                <div className="w-14 h-14 rounded-full bg-[#7B4BB61A] flex items-center justify-center mb-4">
                                    <Briefcase className="text-[#7B4BB6]" size={24} />
                                </div>
                                <h3 className="font-ibmplex text-[20px] font-medium text-black mb-3">
                                    {audiences[2].title}
                                </h3>
                                <p className="text-black text-[16px] font-regular leading-relaxed">
                                    {audiences[2].description}
                                </p>
                            </div>

                            {/* Bottom Right */}
                            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border-t-1 border-[#7B4BB6]">
                                <div className="w-14 h-14 rounded-full bg-[#7B4BB61A] flex items-center justify-center mb-4">
                                    <Users className="text-[#7B4BB6]" size={24} />
                                </div>
                                <h3 className="font-ibmplex text-[20px] font-medium text-black mb-3">
                                    {audiences[3].title}
                                </h3>
                                <p className="text-black text-[16px] font-regular leading-relaxed">
                                    {audiences[3].description}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                   <CTA_BUTN2 />
                </div>
            </section>

            {/* Why You Should Read  Million-Dollar Rental Profits Simplified Book ? */}
            <section id="benefits" className="relative py-20  sm:px-12 bg-gradient-to-b from-[#7B4BB6] to-[#5A2C8E] text-white">
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `url(${image10})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                    }}
                ></div>
                <div className="container mx-auto px-4 relative z-10">
                    <h2 className="font-ibmplex text-center text-[35px] sm:text-[50px] font-bold leading-tight">
                        <span className="text-white">Why You Should Read </span>
                        <span className="text-[#F9C646]">Million-Dollar Rental Profits Simplified Book?</span>
                    </h2>
                    <p className="text-[18px] text-center text-white mb-12">
                        Designed for investors, professionals, and wealth builders ready to scale their real estate journey to the next level.
                    </p>
                    <div className='text-justify'>
                        <div className='bg-[#FFFFFF0F] border border-[#FFFFFF40] flex items-center gap-4 py-4 px-8 rounded-lg mb-6'>
                            <div className='bg-[#F9C646] text-black p-2 flex justify-center items-center rounded-full'><HiOutlineLightBulb className='w-6 h-6' /></div>
                            <div>
                                <div className='font-ibmplex text-white text-[20px] font-bold'>Simplified Strategy</div>
                                <div className='text-[#FFFFFFCC] font-regular text-[20px]'>Cut through the noise with an easy-to-follow roadmap that transforms complex real estate investing into simple, repeatable steps — perfect for both beginners and seasoned investors.</div>
                            </div>
                        </div>
                        <div className='bg-[#FFFFFF0F] border border-[#FFFFFF40] flex items-center gap-4 py-4 px-8 rounded-lg mb-6'>
                            <div className='bg-[#F9C646] text-black p-2 flex justify-center items-center rounded-full'><IoEaselOutline className='w-6 h-6' /></div>
                            <div>
                                <div className='font-ibmplex text-white text-[20px] font-bold'>Action-Oriented Framework</div>
                                <div className='text-[#FFFFFFCC] text-[20px]'>No fluff, only execution. Learn practical tools, worksheets, and models you can apply instantly to start building and scaling your rental portfolio today.</div>
                            </div>
                        </div>
                        <div className='bg-[#FFFFFF0F] border border-[#FFFFFF40] flex items-center gap-4 py-4 px-8 rounded-lg mb-6'>
                            <div className='bg-[#F9C646] text-black p-2 flex justify-center items-center rounded-full'><CircleCheck className='w-6 h-6' /></div>
                            <div>
                                <div className='font-ibmplex text-white text-[20px] font-bold'>Real-World Case Studies</div>
                                <div className='text-[#FFFFFFCC] text-[20px]'>Gain inspiration and insights from real investors who turned small beginnings into $10M+ portfolios using Dr. Mamata Jain’s proven methods and strategies.</div>
                            </div>
                        </div>
                        <div className='bg-[#FFFFFF0F] border border-[#FFFFFF40] flex items-center gap-4 py-4 px-8 rounded-lg mb-6'>
                            <div className='bg-[#F9C646] text-black p-2 flex justify-center items-center rounded-full'><TbAlertTriangle className='w-6 h-6' /></div>
                            <div>
                                <div className='font-ibmplex text-white text-[20px] font-bold'>Tax & Risk Mastery</div>
                                <div className='text-[#FFFFFFCC] text-[20px]'>Understand how to legally maximise taxes, protect your assets, and safeguard your portfolio from market fluctuations ensuring stable, long-term profitability.</div>
                            </div>
                        </div>
                        <div className='bg-[#FFFFFF0F] border border-[#FFFFFF40] flex items-center gap-4 py-4 px-8 rounded-lg mb-6'>
                            <div className='bg-[#F9C646] text-black p-2 flex justify-center items-center rounded-full'><Globe className='w-6 h-6' /></div>
                            <div>
                                <div className='font-ibmplex text-white text-[20px] font-bold'>Global Insight</div>
                                <div className='text-[#FFFFFFCC] text-[20px]'>Built on experience from global markets like Dubai, this book gives you timeless, location-agnostic principles that can help you thrive in any real estate environment.</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col sm:flex-row gap-4 mt-18 justify-center'>
                    <button onClick={() => (window.location.href = `/books/mdrp/checkout?type=hardcopy&reference=${ref}`)} className="shadow-2xl cursor-pointer bg-[#F9C646] border border-[#F9C646] hover:bg-[#7B4BB6] mx-4 lg:mx-0 text-black px-2 sm:px-12 py-4 rounded-[8px] text-[17px] font-medium mb-2 sm:mb-0">
                        <span style={{ animation: 'breathe 2s ease-in-out infinite', display: 'inline-block' }}>
                            📘 Get Your Hard Copy Now
                        </span>
                    </button>
                    <button onClick={() => (window.location.href = `/books/mdrp/checkout?type=ebook&reference=${ref}`)} className="shadow-2xl cursor-pointer bg-[#F9C646] border border-[#F9C646] hover:bg-[#7B4BB6] mx-4 lg:mx-0 text-black px-2 sm:px-12 py-4 rounded-[8px] text-[17px] font-medium mb-2 sm:mb-0">
                        <span style={{ animation: 'breathe 2s ease-in-out infinite', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                            📥 Get Your Digital Copy Now
                        </span>
                    </button>
                </div>
            </section>

            <div className="relative bg-white py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
                {/* Purple gradient background - centered */}
                {/* <div className="absolute inset-0 flex items-start justify-center">
                    <div className="w-150 rounded-full max-w-2xl h-150 bg-gradient-to-b from-purple-200 via-purple-100 to-transparent opacity-50 blur-2xl"></div>
                </div> */}
                <div className="max-w-5xl mx-auto relative z-10">
                    {/* Header */}
                    <div className="text-center mb-16 pt-8">
                        <h1 className="font-ibmplex text-center text-[35px] sm:text-[50px] font-bold leading-tight mb-6">
                            <span className="text-black">Chapter Highlights of </span>
                            <span className="text-[#7B4BB6]">Million-Dollar Rental Profits Simplified Book</span>
                        </h1>
                        <p className="text-[18px] text-center text-black mb-12">
                            A deep dive into the key lessons, strategies, and systems that turn ordinary investors into $10M+ wealth builders.
                        </p>
                    </div>

                    {/* Chapter Timeline */}
                    <div className="relative max-w-4xl mx-auto">
                        {/* Chapters */}
                        <div className="space-y-0">
                            {chapters.map((chapter, index) => (
                                <div key={index} className="relative">
                                    {/* Content Layout */}
                                    <div className={`flex items-center gap-6 mb-8 ${index % 2 === 0 ? 'flex-row-reverse' : 'flex-row'}`}>
                                        {/* Number Badge */}
                                        <div className="relative flex-shrink-0">
                                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-b from-[#7B4BB6] to-[#A678D0] rounded-full flex items-center justify-center text-white text-[20px] shadow-lg z-10 relative">
                                                {chapter.number}
                                            </div>
                                        </div>

                                        {/* Content Card */}
                                        <div className={`flex-1 bg-[#FAF8FB] rounded-lg p-5 sm:p-6 shadow-md border border-[#FAF8FB] ${index % 2 === 0 ? 'text-justify lg:text-right' : 'text-justify'}`}>
                                            <h3 className="font-ibmplex text-[20px] font-medium text-black mb-2">
                                                {chapter.title}
                                            </h3>
                                            <p className="text-[16px] text-[#000000BF] text-justify leading-relaxed">
                                                {chapter.description}
                                            </p>
                                        </div>
                                        {/* Connecting Line */}
                                        {index < chapters.length - 1 && (
                                            <div className="absolute left-1/2 top-full w-1 h-8 bg-[#7B4BB6] -translate-x-1/2"></div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <CTA_BUTN2 />
                </div>
            </div>

            <div className="bg-[#F4EEFC]">
                {/* Hero Section */}
                <section className="py-12 px-6 md:px-12 lg:px-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-8">
                            {/* Left Content */}
                            <div className="flex-1 space-y-6 flex flex-col justify-between">
                                <div>
                                    <div className="font-ibmplex text-[40px] font-bold text-black leading-tight">
                                        <p className='text-center lg:text-justify'>

                                            Million-Dollar Rental Profits Simplified is <span className='text-[#7B4BB6]'>NOT Just Another Real Estate Book!</span>
                                        </p>
                                    </div>
                                    <p className="text-[18px] text-[#000000BF] leading-relaxed mt-6">
                                        <p className='text-justify'>

                                            Unlike typical investment guides filled with jargon and complexity, Million-Dollar Rental Profits Simplified transforms real estate mastery into a clear, actionable system.
                                        </p>
                                    </p>
                                </div>
                                <div className="flex justify-center lg:justify-start">
                                    <img loading="lazy" 
                                        src={image6}
                                        alt="Book with rental properties"
                                        className="w-full max-w-md rounded-[10px] shadow-xl"
                                    />
                                </div>
                            </div>

                            {/* Right Content - Benefits Box */}
                            <div className="flex-1 bg-[#FBF6FD] rounded-2xl shadow-xl p-8 flex flex-col justify-start">
                                <div className="space-y-6">
                                    <div className="flex items-start gap-3">
                                        <div>
                                            <p className="text-[22px] font-semibold text-[#7B4BB6] mb-2"> This book gives you:</p>
                                        </div>
                                    </div>

                                    <ul className="list-disc text-black text-[22px] space-y-4 ml-5">
                                        <li className="leading-relaxed">
                                            Step-by-step frameworks to scale from your first property to multi-million-dollar wealth.
                                        </li>
                                        <li className="leading-relaxed">
                                            Real-world lessons from investors who turned strategy into freedom.
                                        </li>
                                        <li className="leading-relaxed">
                                            A roadmap to financial growth that’s actually achievable — no guesswork, no fluff.
                                        </li>
                                    </ul>

                                    <div className="pt-10">
                                        <p className="text-[#7B4BB6] text-justify lg:text-center text-[22px] font-medium leading-relaxed">
                                            The best part? You don’t need massive capital or insider connections just the right system and mindset.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Second Section */}
                <section className="py-12 px-6 md:px-12 lg:px-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col lg:flex-row-reverse items-stretch justify-between gap-8">
                            {/* Right Content */}
                            {/* <div className="flex-1 space-y-6"> */}
                            <div className="flex-1 space-y-6 flex flex-col justify-between mb-8 sm:mb-0">
                                <div>
                                    <div className="font-ibmplex text-[40px] font-bold text-black leading-tight text-right">
                                        <p className='text-center lg:text-justify'>

                                            We Built Million-Dollar Portfolios By <span className='text-[#7B4BB6]'>Breaking The Old Rules of Real Estate!</span>
                                        </p>
                                    </div>
                                    <p className="text-[18px] text-[#000000BF] leading-relaxed mt-6 text-right">
                                        <p className="text-justify">

                                            Gone are the days when you needed deep pockets or decades of experience to succeed. This book flips traditional investing on its head showing
                                            you how to use smart financing, leverage, and structure to grow faster.
                                        </p>
                                    </p>
                                </div>
                                <div className="flex justify-end">
                                    <img loading="lazy" 
                                        src={image7}
                                        alt="Book with rental properties"
                                        className="w-full max-w-md rounded-[10px] shadow-xl"
                                    />
                                </div>
                            </div>

                            {/* Left Content - Success Box */}
                            {/* <div className="flex-1 bg-[#FBF6FD] rounded-2xl shadow-xl p-8 flex flex-col justify-center h-full"> */}
                            <div className="flex-1 bg-[#FBF6FD] rounded-2xl shadow-xl p-8 flex flex-col justify-start">
                                <div className="space-y-6">
                                    <div className="flex items-start gap-3 pt-10">
                                        <div>
                                            <p className="text-[22px] font-semibold text-[#7B4BB6] mb-2">Our investors achieved success by:</p>
                                        </div>
                                    </div>

                                    <ul className="list-disc text-black text-[22px] space-y-4 ml-5">
                                        <li className="leading-relaxed">
                                            Using creative financing to fund new acquisitions.
                                        </li>
                                        <li className="leading-relaxed">
                                            Turning equity into an engine for reinvestment.
                                        </li>
                                        <li className="leading-relaxed">
                                            Building cash flow that sustains growth not just short-term gains.
                                        </li>
                                    </ul>

                                    <div className="pt-6">
                                        <p className="text-[#7B4BB6] text-justify lg:text-center text-[22px] font-medium leading-relaxed">
                                            Million-Dollar Rental Profits Simplified is proof that bold, informed strategy beats big budgets every single time.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-12 px-6 md:px-12 lg:px-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-8">
                            {/* Left Content */}
                            <div className="flex-1 space-y-6 flex flex-col justify-between">
                                <div>
                                    <div className="font-ibmplex text-[40px] font-bold text-black leading-tight">
                                        <p className='text-center lg:text-justify'>

                                            Our Approach to Growth Has Created <span className='text-[#7B4BB6]'>Financial Freedom Beyond Expectation!</span>
                                        </p>
                                    </div>
                                    <p className="text-[18px] text-[#000000BF] leading-relaxed mt-6">
                                        <p className='text-justify'>

                                            By following Dr. Mamata Jain’s proven systems, investors are now creating income that works for them — not because of them.
                                        </p>
                                    </p>
                                </div>
                                <div className="flex justify-center lg:justify-start">
                                    <img loading="lazy" 
                                        src={image8}
                                        alt="Book with rental properties"
                                        className="w-full max-w-md rounded-[10px] shadow-xl"
                                    />
                                </div>
                            </div>

                            {/* Right Content - Benefits Box */}
                            <div className="flex-1 bg-[#FBF6FD] rounded-2xl shadow-xl p-8 flex flex-col justify-start">
                                <div className="space-y-6">
                                    <div className="flex items-start gap-3">
                                        <div>
                                            <p className="text-[22px] font-semibold text-[#7B4BB6] mb-2">You’ll learn how to:</p>
                                        </div>
                                    </div>

                                    <ul className="list-disc text-black text-[22px] space-y-4 ml-5">
                                        <li className="leading-relaxed">
                                            Structure your portfolio to grow sustainably.
                                        </li>
                                        <li className="leading-relaxed">
                                            Reduce taxes while increasing returns.
                                        </li>
                                        <li className="leading-relaxed">
                                            Diversify your assets to protect long-term wealth.
                                        </li>
                                    </ul>

                                    <div className="pt-10">
                                        <p className="text-[#7B4BB6] text-justify lg:text-center text-[22px] font-medium leading-relaxed">
                                            This is the freedom that comes from understanding your money, your market, and your mindset.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Second Section */}
                <section className="py-12 px-6 md:px-12 lg:px-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col lg:flex-row-reverse items-stretch justify-between gap-8">
                            {/* Right Content */}
                            <div className="flex-1 space-y-6 flex flex-col justify-between mb-8 sm:mb-0">
                                <div>
                                    <div className="font-ibmplex text-[40px] font-bold text-black leading-tight text-right">
                                        <p className='text-center lg:text-justify'>

                                            We Didn’t Have Huge Capital
                                            or Connections <span className='text-[#7B4BB6]'>Just Strategy And Discipline!</span>
                                        </p>
                                    </div>
                                    <p className="text-[18px] text-[#000000BF] leading-relaxed mt-6 text-right">
                                        <p className='text-justify'>

                                            Dr. Mamata Jain’s journey began like many others without family wealth or industry privilege. Through knowledge, persistence, and structured systems, she turned a single investment into a multi-million-dollar portfolio.
                                        </p>
                                    </p>
                                </div>
                                <div className="flex justify-end">
                                    <img loading="lazy" 
                                        src={image9}
                                        alt="Book with rental properties"
                                        className="w-full max-w-md rounded-[10px] shadow-xl"
                                    />
                                </div>
                            </div>

                            {/* Left Content - Success Box */}
                            <div className="flex-1 bg-[#FBF6FD] rounded-2xl shadow-xl p-8 flex flex-col justify-start">
                                <div className="space-y-6">
                                    <div className="flex items-start gap-3 pt-10">
                                        <div>
                                            <p className="text-[22px] font-semibold text-[#7B4BB6] mb-2">This book is built for those who:</p>
                                        </div>
                                    </div>

                                    <ul className="list-disc text-black text-[22px] space-y-4 ml-5">
                                        <li className="leading-relaxed">
                                            Are ready to replace uncertainty with a clear, scalable strategy.
                                        </li>
                                        <li className="leading-relaxed">
                                            Want to create generational wealth using proven, ethical models.
                                        </li>
                                        <li className="leading-relaxed">
                                            Believe success is earned through action, not luck.
                                        </li>
                                    </ul>

                                    <div className="pt-6">
                                        <p className="text-[#7B4BB6]  text-[22px] font-medium text-justify lg:text-center leading-relaxed">
                                            Million-Dollar Rental Profits Simplified isn’t about theory — it’s about transformation. It’s the bridge between ambition and financial independence.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <div id='faqs' className="bg-[#FBF6FD] py-16 px-4 text-black">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <h1 className="text-[#000] font-ibmplex text-center text-[35px] sm:text-[50px] font-bold mb-12 leading-tight">
                        Frequently <span className="text-[#7B4BB6]">Asked Questions</span>
                    </h1>

                    {/* FAQ Items */}
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-[8px] border border-[#7B4BB6] overflow-hidden transition-all duration-200 hover:shadow-md"
                            >
                                {/* Question Button */}
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full px-6 py-5 flex items-center cursor-pointer justify-between text-left hover:bg-gray-50 transition-colors"
                                >
                                    <span className="text-base md:text-lg font-medium text-gray-800 pr-4">
                                        {faq.question}
                                    </span>
                                    <span className="text-[#7B4BB6] flex-shrink-0">
                                        {openIndex === index ? (
                                            <X size={24} />
                                        ) : (
                                            <Plus size={24} />
                                        )}
                                    </span>
                                </button>

                                {/* Answer */}
                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                        }`}
                                >
                                    <div className="px-6 pb-5 pt-2">
                                        <p className="text-gray-600 text-justify leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className='xl:-mt-22 bg-[#FBF6FD]'>
                <CTA_BUTN2 />
            </div>
            <footer className="bg-[#7B4BB6] text-white pb-3 sm:py-20 mb-10 lg:mb-16">
                <div className=" mx-auto px-6 sm:px-18">
                    {/* Logo Section - Full Width */}
                    <div className="mb-6">
                        <img loading="lazy" 
                            src={logo}
                            alt="1XL Infra Logo"
                            className="h-auto lg:w-[20%]"
                        />
                    </div>

                    {/* Main Footer Content */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                        {/* About the Book */}
                        <div>
                            {/* <h3 className="text-[20px] font-bold mb-2 text-[#F9C646]">About the Book</h3> */}
                            <p className="text-white text-[18px] leading-relaxed text-justify">
                                A step-by-step guide by Dr. Mamata Dhiraj Jain to build, scale, and secure a $10M+ real estate portfolio with smart, simplified strategies.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="text-[20px] font-bold mb-2 text-[#F9C646]">Quick Links</h3>
                            <ul className="space-y-1">
                                {links.map((link) => (
                                    <li key={link.id}>
                                        <a
                                            href={link.src}
                                            className="text-white text-[18px] transition-all inline-block rounded-md hover:bg-white/10"
                                        >
                                            {link.link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal */}
                        <div>
                            <h3 className="text-[20px] font-bold mb-2 text-[#F9C646]">Legal</h3>
                            <ul className="space-y-1">
                                {[
                                    { name: "Privacy Policy", path: "/books/mdrp/privacy-policy" },
                                    { name: "Terms & Conditions", path: "/books/mdrp/terms" },
                                    { name: "Return Policy", path: "/books/mdrp/return-policy" },
                                    { name: "Shipping Policy", path: "/books/mdrp/shipping-policy" },
                                    { name: "Payment Policy", path: "/books/mdrp/payment-policy" },
                                    { name: "Cookie Policy", path: "/books/mdrp/cookie-policy" },
                                ].map((item, idx) => (
                                    <li key={idx}>
                                        <a
                                            href={item.path}
                                            className="text-white hover:text-white text-[18px] transition-all inline-block rounded-md hover:bg-white/10"
                                        >
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>


                        {/* Connect With Us */}
                        <div>
                            <h3 className="text-[20px] font-bold mb-2 text-[#F9C646]">Connect With Us</h3>

                            {/* Email */}
                            <a
  href="mailto:support@1XL.com"
  onClick={(e) => {
    if (window.innerWidth > 768) {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=support@1XL.com",
        "_blank"
      );
      e.preventDefault();
    }
  }}
  className="flex items-center gap-2 text-gray-200 hover:text-white hover:bg-white/10 text-sm mb-6 group cursor-pointer"
>
                  <svg
                    className="w-5 h-5 xl:mt-1.5 flex-shrink-0"
                    fill="none" npm
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="break-all text-[18px]">
                    support@1XL.com
                  </span>
                </a>

                            <div className="flex flex-nowrap gap-1.5 pb-2">
                                <a
                                    href="https://www.instagram.com/mamatajain1xl/"
                                    className="relative group w-6 h-6 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
                                    aria-label="Instagram"
                                    target="blank"
                                >
                                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                                        Instagram
                                    </span>
                                    <svg className="w-4 h-4" fill="white" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.linkedin.com/company/mamatajain1xl/"
                                    className="relative group w-6 h-6 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
                                    aria-label="LinkedIn"
                                    target="blank"
                                >
                                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                                        LinkedIn
                                    </span>
                                    <svg className="w-4 h-4" fill="white" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.facebook.com/MamataJain1XL/"
                                    className="relative group w-6 h-6 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
                                    aria-label="Facebook"
                                    target="blank"
                                >
                                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                                        Facebook
                                    </span>
                                    <svg className="w-4 h-4" fill="white" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.youtube.com/@MamataJain1XL"
                                    className="relative group w-6 h-6 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
                                    aria-label="YouTube"
                                    target="blank"
                                >
                                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                                        YouTube
                                    </span>
                                    <svg className="w-4 h-4" fill="white" viewBox="0 0 24 24">
                                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://x.com/mamatajain1xl"
                                    className="relative group w-6 h-6 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                                    aria-label="X"
                                    target="blank"
                                >
                                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                                        X
                                    </span>
                                    <svg className="w-4 h-4" fill="white" viewBox="0 0 24 24">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.threads.com/@mamatajain1xl"
                                    className="relative group w-6 h-6 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                                    aria-label="Threads"
                                    target="blank"
                                >
                                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                                        Threads
                                    </span>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 16 16"
                                    >
                                        <path
                                            fill="#fff"
                                            d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                                        />
                                    </svg>
                                </a>



                                <a
                                    href="https://www.pinterest.com/mamatajain1xl/"
                                    className="relative group w-6 h-6 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
                                    aria-label="Pinterest"
                                    target="blank"
                                >
                                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                                        Pinterest
                                    </span>
                                    <svg className="w-4 h-4" fill="white" viewBox="0 0 24 24">
                                        <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-white my-8"></div>

                    {/* Copyright */}


                    <p className="text-center text-white text-[14px]">
                       © {new Date().getFullYear()}
                        <a href="https://drmamatajain.com/" target="blank" className="hover:text-yellow-400 cursor-pointer"> Dr. Mamata Dhiraj Jain. </a>
                        All Rights Reserved.
                    </p>

                </div>
            </footer>

            {/* ✅ Sticky Footer - Single Line Responsive */}
            <div className="fixed border-1 rounded-t-xl border-[#7B4BB6] bottom-0 left-0 right-0 bg-white shadow-2xl z-50">
                <div className="flex items-center justify-between gap-2 px-2 sm:px-4 lg:px-8 py-1 lg:py-3 overflow-x-auto no-scrollbar">

                    <div className="cta-dynamic bg-[#7B4BB6] flex items-center justify-center flex-shrink-0 lg:w-[260px] text-center sm:px-4 rounded-md sm:min-w-[110px] space-x-2" style={{ animation: 'breathe 2s ease-in-out infinite', display: 'inline-block' }}>
                        <span className="text-white cta-text font-bold sm:text-[30px] whitespace-nowrap">
                            {pricing.symbol}{pricing.amount}
                        </span>
                        <span className="text-white line-through text-[18px] sm:text-[18px] font-medium whitespace-nowrap">
                            {pricing.symbol}{pricing.discount}
                        </span>
                    </div>



                    <div className="flex-1 flex items-center justify-center min-w-[120px] sm:min-w-[120px]">
                        <div className="text-center">
                            <p className="text-black text-[10px] sm:text-[13px] mb-0">
                                Offer Will Expire In
                            </p>
                            <div className="flex items-center justify-center gap-[4px] sm:gap-2">

                                <div className="text-center">
                                    <div className="text-[#F9C646] font-bold text-[18px] sm:text-[24px]">
                                        {String(timeLeft.hours).padStart(2, "0")}
                                    </div>
                                    <div className="text-black text-[9px] sm:text-[12px]">
                                        Hours
                                    </div>
                                </div>
                                <span className="text-[#F9C646] font-bold text-[18px] sm:text-[24px] pb-3 sm:pb-4">
                                    :
                                </span>

                                <div className="text-center">
                                    <div className="text-[#F9C646] font-bold text-[18px] sm:text-[24px]">
                                        {String(timeLeft.minutes).padStart(2, "0")}
                                    </div>
                                    <div className="text-black text-[9px] sm:text-[12px]">
                                        Minutes
                                    </div>
                                </div>
                                <span className="text-[#F9C646] font-bold text-[18px] sm:text-[24px] pb-3 sm:pb-4">
                                    :
                                </span>


                                <div className="text-center">
                                    <div className="text-[#F9C646] font-bold text-[18px] sm:text-[24px]">
                                        {String(timeLeft.seconds).padStart(2, "0")}
                                    </div>
                                    <div className="text-black text-[9px] sm:text-[12px]">
                                        Seconds
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <button onClick={() => window.location.href = `/books/mdrp/checkout?type=ebook&reference=${ref}`} className="cursor-pointer hover:text-black hover:animation-[pulse_0.6s_ease-in-out] border border-[#7B4BB6] bg-white text-black lg:w-[160px] sm:text-[25px] flex-shrink-0 cta-text font-semibold px-3 sm:px-5 py-2 rounded-md hover:bg-gray-100 transition duration-200 text-[12px] whitespace-nowrap">
                        Order Now
                    </button>
                </div>
            </div>
        </div>
    );
}