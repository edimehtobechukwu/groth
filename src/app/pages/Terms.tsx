import React from 'react';

export default function Terms() {
    return (
        <div className="min-h-screen bg-white">
             <div className="px-6 md:px-12 py-16 md:py-24 border-b border-black/10">
                <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl font-bold mb-8">Terms of Use</h1>
                 <p className="font-['Inter'] opacity-60">Last updated: February 10, 2026</p>
            </div>
            
            <div className="px-6 md:px-12 py-16 max-w-4xl mx-auto font-['Inter'] text-sm md:text-base leading-relaxed opacity-80 space-y-8">
                <p>
                    Welcome to the Groth Architecture website. By accessing or using our website, you agree to comply with and be bound by the following terms and conditions.
                </p>
                
                <h3 className="font-bold text-black text-lg mt-8">1. Intellectual Property</h3>
                <p>
                    All content on this website, including but not limited to text, images, graphics, logos, and software, is the property of Groth Architecture and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works from any content on this site without our express written permission.
                </p>

                <h3 className="font-bold text-black text-lg mt-8">2. Use of Website</h3>
                <p>
                    You agree to use this website only for lawful purposes and in a way that does not infringe the rights of, restrict, or inhibit anyone else's use and enjoyment of the website.
                </p>

                <h3 className="font-bold text-black text-lg mt-8">3. Disclaimer</h3>
                <p>
                    The materials on this website are provided on an "as is" basis. Groth Architecture makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
                
                <h3 className="font-bold text-black text-lg mt-8">4. Changes to Terms</h3>
                <p>
                   We reserve the right to modify these terms at any time. Your continued use of the website following any changes signifies your acceptance of the new terms.
                </p>
            </div>
        </div>
    )
}
