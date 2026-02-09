import React from 'react';

export default function SoBFooter() {
    return (
        <footer className="bg-gray-900 text-white py-8 mt-16">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-center md:text-left">
                        <p className="text-sm">
                            Built by <strong className="text-bitcoin-orange">Sumit Das</strong>
                        </p>
                    </div>
                    <div className="flex gap-6 items-center">
                        <a
                            href="https://github.com/Sumit-ai-dev"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-bitcoin-orange transition-colors"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
