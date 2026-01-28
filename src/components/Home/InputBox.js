import React, { useState } from 'react'
import Links from './Links';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const InputBox = () => {
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [addLinks, setAddLinks] = useState([]);
  const [isFocused, setIsFocused] = useState(false);

  // Primary API: TinyURL
  const shortenWithTinyURL = async (url) => {
    const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
    if (!response.ok) throw new Error('TinyURL API failed');
    return await response.text();
  }

  // Fallback API: is.gd
  const shortenWithIsGd = async (url) => {
    const response = await fetch(`https://is.gd/create.php?format=simple&url=${encodeURIComponent(url)}`);
    if (!response.ok) throw new Error('is.gd API failed');
    return await response.text();
  }

  const fetchData = async (originalUrl) => {
    try {
      return await shortenWithTinyURL(originalUrl);
    } catch {
      try {
        return await shortenWithIsGd(originalUrl);
      } catch {
        throw new Error('Failed to shorten URL');
      }
    }
  }

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch {
      return false;
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!link.trim()) {
      toast.error("Please enter a URL");
      return;
    }

    let urlToShorten = link.trim();
    if (!urlToShorten.startsWith('http://') && !urlToShorten.startsWith('https://')) {
      urlToShorten = 'https://' + urlToShorten;
    }

    if (!isValidUrl(urlToShorten)) {
      toast.error("Please enter a valid URL");
      return;
    }

    setLoading(true);

    try {
      const shortenedUrl = await fetchData(urlToShorten);
      setAddLinks(prevLinks => [...prevLinks, [urlToShorten, shortenedUrl]]);
      toast.success("Link shortened successfully!");
      setLink("");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container-wide pb-8">
      {/* Input Card */}
      <div className={`
        card p-6 md:p-8 transition-all duration-300
        ${isFocused ? 'shadow-medium border-ink-200' : 'shadow-soft'}
      `}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Label */}
          <label className="block">
            <span className="text-sm font-medium text-ink-700 mb-2 block">
              Paste your long URL
            </span>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <input
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="https://example.com/your-very-long-url-here..."
                disabled={loading}
                className="input pl-12 pr-4"
              />
            </div>
          </label>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary btn-lg w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Shortening...</span>
              </>
            ) : (
              <>
                <span>Shorten link</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Links List */}
      {addLinks.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-medium text-ink-500 px-1">
            Your shortened links ({addLinks.length})
          </h3>
          {addLinks
            .filter(item => item[0] && item[1])
            .slice()
            .reverse()
            .map((item, index) => (
              <Links
                key={`link-${index}-${item[1]}`}
                link={item[0]}
                shortenLink={item[1]}
              />
            ))}
        </div>
      )}

      <ToastContainer
        position="bottom-center"
        autoClose={2500}
        hideProgressBar
        closeButton={false}
        toastClassName="!bg-ink-800 !text-white !rounded-xl !shadow-elevated !px-4 !py-3"
      />
    </section>
  )
}

export default InputBox