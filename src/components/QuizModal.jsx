import React from 'react';
import { X } from 'lucide-react';

const QuizModal = ({ onClose }) => {
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-btn" onClick={onClose}>
                    <X size={24} />
                </button>
                <h2>Find Your Perfect Coffee</h2>
                <div className="quiz-steps">
                    {/* Placeholder content */}
                    <p>Coming Soon...</p>
                    <button className="primary-btn" onClick={onClose}>Start Quiz</button>
                </div>
            </div>
            <style jsx>{`
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2000;
                }
                .modal-content {
                    background: var(--color-bg-light);
                    padding: 3rem;
                    border-radius: 20px;
                    width: 90%;
                    max-width: 500px;
                    position: relative;
                    text-align: center;
                    border: 1px solid rgba(212, 163, 115, 0.2);
                }
                .close-btn {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    color: var(--color-text-muted);
                }
                h2 {
                    margin-bottom: 2rem;
                    font-size: 2rem;
                }
                .primary-btn {
                    background: var(--color-primary);
                    color: var(--color-black);
                    padding: 1rem 2rem;
                    border-radius: 50px;
                    font-weight: 700;
                    margin-top: 2rem;
                }
            `}</style>
        </div>
    );
};
export default QuizModal;
