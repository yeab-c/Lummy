'use client';

import React, { useState } from 'react';
import { Button } from '@/app/components/Button';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-cream">
      <section className="section-dark py-12 md:py-16 text-center">
        <div className="max-w-[1200px] mx-auto px-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-cream mb-4">Get in touch</h1>
          <p className="text-base md:text-lg text-cream opacity-90 max-w-[600px] mx-auto">
            Questions, feedback, or just want to say hello.
          </p>
        </div>
      </section>

      <section className="section-light py-12 md:py-20">
        <div className="max-w-[560px] mx-auto px-6">
          {submitted ? (
            <div className="text-center py-10">
              <h2 className="text-2xl font-serif text-black mb-4">Message Sent</h2>
              <p className="text-black mb-8">
                Thanks for reaching out. We will get back to you soon.
              </p>
              <Button variant="secondary" onClick={handleReset}>
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="name" className="block text-sm font-medium text-black mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full py-3 px-4 border border-border-light text-sm bg-white"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium text-black mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full py-3 px-4 border border-border-light text-sm bg-white"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-black mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What would you like to tell us?"
                  rows={5}
                  className="w-full py-3 px-4 border border-border-light text-sm bg-white"
                  required
                />
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Send message
              </Button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
