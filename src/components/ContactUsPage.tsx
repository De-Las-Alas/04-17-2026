import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';

interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

const ContactUsPage = () => {
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError('');
    };

    const validateForm = (): boolean => {
        if (!formData.name.trim()) {
            setError('Name is required');
            return false;
        }
        if (!formData.email.trim()) {
            setError('Email is required');
            return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setError('Please enter a valid email address');
            return false;
        }
        if (!formData.subject.trim()) {
            setError('Subject is required');
            return false;
        }
        if (!formData.message.trim()) {
            setError('Message is required');
            return false;
        }
        return true;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (validateForm()) {
            // Here you would normally send the form data to a backend API
            console.log('Form submitted:', formData);
            setSubmitted(true);
            
            // Reset form after 3 seconds
            setTimeout(() => {
                setFormData({ name: '', email: '', subject: '', message: '' });
                setSubmitted(false);
            }, 3000);
        }
    };

    return (
        <div className="app">
            <Header />
            <main className="main-content">
                <div className="contact-us-container">
                    <h1>Contact Us</h1>
                    <p className="contact-intro">Have a question or feedback? We'd love to hear from you! Fill out the form below and we'll get back to you as soon as possible.</p>
                    
                    {submitted ? (
                        <div className="success-message">
                            <h3>Thank you for your message!</h3>
                            <p>We've received your inquiry and will respond within 24 hours.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="contact-form">
                            {error && <div className="error-message">{error}</div>}
                            
                            <div className="form-group">
                                <label htmlFor="name">Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Your name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="your.email@example.com"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject">Subject *</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                    placeholder="What is this about?"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    placeholder="Tell us your thoughts..."
                                    rows={6}
                                    required
                                />
                            </div>

                            <button type="submit" className="submit-btn">Send Message</button>
                        </form>
                    )}

                    <div className="contact-info">
                        <h3>Other Ways to Reach Us</h3>
                        <p><strong>Email:</strong> support@dailyharvest.com</p>
                        <p><strong>Phone:</strong> 1-800-HARVEST-1</p>
                        <p><strong>Hours:</strong> Monday - Friday, 9 AM - 5 PM EST</p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ContactUsPage;
