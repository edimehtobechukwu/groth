import React from 'react';

export default function Privacy() {
    return (
        <div className="min-h-screen bg-white">
            <div className="px-6 md:px-12 py-16 md:py-24 border-b border-black/10">
                <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl font-bold mb-8">Privacy Policy</h1>
                <p className="font-['Inter'] opacity-60">Last updated: February 10, 2026</p>
            </div>
            
            <div className="px-6 md:px-12 py-16 max-w-4xl mx-auto font-['Inter'] text-sm md:text-base leading-relaxed opacity-80 space-y-8">
                <p>
                    Groth Architecture ("we," "our," or "us") respects your privacy and is committed to protecting it through our compliance with this policy.
                </p>
                
                <h3 className="font-bold text-black text-lg mt-8">1. Information We Collect</h3>
                <p>
                    We may collect personal information that you voluntarily provide to us when you subscribe to our newsletter, fill out a contact form, or otherwise communicate with us. This information may include your name, email address, phone number, and any other details you choose to provide.
                </p>

                <h3 className="font-bold text-black text-lg mt-8">2. How We Use Your Information</h3>
                <p>
                    We use the information we collect to communicate with you, provide you with information about our projects and services, and improve our website. We do not sell, trade, or otherwise transfer your personal information to outside parties.
                </p>

                <h3 className="font-bold text-black text-lg mt-8">3. Cookies</h3>
                <p>
                    Our website may use "cookies" to enhance the user experience. You may choose to set your web browser to refuse cookies or to alert you when cookies are being sent.
                </p>
                
                <h3 className="font-bold text-black text-lg mt-8">4. Contact Us</h3>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at hello@groth.com.
                </p>
            </div>
        </div>
    )
}
