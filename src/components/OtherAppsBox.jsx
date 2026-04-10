import { useState } from 'react'
import React from 'react'
import OtherAppCard from './OtherAppCard'


function OtherAppsBox() {

    const [currentIndex, setCurrentIndex] = useState(0)
    const data = [
        {
            img: 'images/26.png',
            title: 'BetterDocs for Shopify – Advanced Knowledge Base App',
            description: 'Boost customer satisfaction with an efficient AI-enhanced knowledge base & FAQ system. Build smart documentation and reduce support load effortlessly.',
            features: ["Create high-performing docs FAQs with Magic AI Autowrite", "Enable Live Chat & Instant Answers for seamless customer support", "Customize your knowledge base with intuitive design options", "Track performance with in-depth analytics"]
        },

        {
            img: 'images/27.png',
            title: 'EasyFlow Product Options',
            description: 'EasyFlow Product Options is a Shopify app designed to enhance product customization and streamline the management of product options for online stores.',
            features: ['Allows customers to personalize products with text, images, and more', 'Dynamically shows or hides options based on customer selections', 'Customers can upload files for personalized products', 'Centralized management of all product options and']
        },

        {
            img: 'images/28.png',
            title: 'StoreFAQ-Product FAQ Builder',
            description: 'Create FAQ pages or build individual product FAQS with Al to reduce support tickets and improve the customer experience.',
            features: ['Use the advanced Al Autowrite feature for writing FAQs instantly', 'Design the FAQ page with various customizations', 'Drag & drop to add the StoreFAQ App block anywhere on a page', 'Export or import FAQs without any hassle']
        },
        {
            img: 'images/29.png',
            title: 'TrustSync - Review Collection App',
            description: 'Boost your business reputation by collecting reviews for Google Review, Trustpilot, Etsy & more while filtering out negative ratings.',
            features: ['Collect customers reviews via review collection emails', 'Auto-publish reviews on popular platforms', 'Review Settings & Email Configurations', 'Manage Negative Feedback while filtering out low ratings']
        }, {
            img: 'images/30.png',
            title: 'StoreSEO - AI SEO Agent',
            description: 'StoreSEO is an AI-powered Shopify app to boost your store’s search engine rankings and organic traffic through AI SEO optimization',
            features: ['Improve ranking in search engines with Product SEO Optimizer & Blog SEO.', 'Generate meta title, description, and tag with AI.', 'AI Image Optimizer, Resizer  speed & alt text image.', 'Local SEO updates, Schema markup, Sitemaps & organic ranking boost']
        }

    ]

    const nextButton = () => {
        setCurrentIndex((prev) => {
            return (prev + 1) % data.length
        })
    }

    const prevButton = () => {
        setCurrentIndex((prev) => {
            return prev === 0 ? data.length - 1 : prev - 1
        })
    }


    return (
        <div>
            <div className='bg-white shadow-2xl h-110 rounded-2xl m-6 p-4'>
                <h1 className='font-semibold text-ms'>Other apps from Storeware</h1>

                <OtherAppCard img={data[currentIndex].img} title={data[currentIndex].title} description={data[currentIndex].description} features={data[currentIndex].features} />

                <div className='flex gap-6 mt-8 justify-center items-center'>
                    <button
                        onClick={prevButton}
                        className='border-2 border-sky-500  rounded-full ransition-all duration-75  hover:scale-105  font-semibold text-md p-2'>Prev</button>

                    <button
                        onClick={nextButton}
                        className='border-2 border-sky-500 ransition-all duration-75  hover:scale-105  rounded-full font-semibold text-md  p-2'>Next</button>
                </div>


            </div>

            <div className='flex justify-between'>
                <img src='images/last.png' className='h-10 m-12' />
                <p className='m-12'>Copyright © 2025 | Storeware | Version 12.0.0</p>
            </div>
        </div>
    )
}

export default OtherAppsBox



