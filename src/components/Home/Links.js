import React, { useState, useEffect } from 'react'

const Links = ({ link, shortenLink }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortenLink);
      setCopied(true);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = shortenLink;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
    }
  };

  // Extract domain for display
  const getDomain = (url) => {
    try {
      const domain = new URL(url).hostname.replace('www.', '');
      return domain.length > 30 ? domain.substring(0, 30) + '...' : domain;
    } catch {
      return url.length > 35 ? url.substring(0, 35) + '...' : url;
    }
  };

  return (
    <div className="card card-interactive p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-up">
      {/* Original URL */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="shrink-0 w-9 h-9 bg-ink-50 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="text-sm text-ink-500 truncate" title={link}>
            {getDomain(link)}
          </p>
        </div>
      </div>

      {/* Arrow */}
      <div className="hidden sm:block text-ink-300">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>

      {/* Short URL and Copy */}
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <a
          href={shortenLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-800 font-medium text-sm hover:text-ocean-600 transition-colors flex items-center gap-1.5 group"
        >
          {shortenLink}
          <svg className="w-3.5 h-3.5 text-ink-400 group-hover:text-ocean-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>

        <button
          onClick={handleCopy}
          className={`
            ml-auto px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200
            ${copied
              ? 'bg-green-500 text-white'
              : 'bg-ink-800 text-white hover:bg-ink-700 hover:-translate-y-px active:translate-y-0'
            }
          `}
        >
          <span className="flex items-center gap-1.5">
            {copied ? (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  )
}

export default Links