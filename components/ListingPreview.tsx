
import React, { useState } from 'react';
import { ProductListing, Platform } from '../types';

interface ListingPreviewProps {
  listing: ProductListing;
  platform: Platform;
}

export const ListingPreview: React.FC<ListingPreviewProps> = ({ listing, platform }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const isAmazon = platform === Platform.AMAZON;

  return (
    <div className={`rounded-2xl border bg-white overflow-hidden shadow-sm transition-all hover:shadow-md ${isAmazon ? 'border-orange-100' : 'border-blue-100'}`}>
      <div className={`px-6 py-4 flex justify-between items-center ${isAmazon ? 'bg-orange-50' : 'bg-blue-50'}`}>
        <div className="flex items-center gap-3">
          {isAmazon ? (
            <div className="bg-orange-500 text-white px-3 py-1 rounded text-xs font-bold">AMAZON</div>
          ) : (
            <div className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold">EBAY</div>
          )}
          <span className="text-sm font-semibold text-slate-700">{platform} Optimization</span>
        </div>
        <span className="text-xs font-medium text-slate-500">Price Guide: {listing.suggestedPriceRange}</span>
      </div>

      <div className="p-6 space-y-6">
        {/* Title */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Product Title</h3>
            <button 
              onClick={() => copyToClipboard(listing.title, 'title')}
              className="text-indigo-600 text-xs font-medium hover:underline"
            >
              {copied === 'title' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <p className="text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100 font-medium leading-relaxed">
            {listing.title}
          </p>
        </div>

        {/* Bullet Points */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Bullet Points</h3>
            <button 
              onClick={() => copyToClipboard(listing.bulletPoints.join('\n'), 'bullets')}
              className="text-indigo-600 text-xs font-medium hover:underline"
            >
              {copied === 'bullets' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <ul className="space-y-2">
            {listing.bulletPoints.map((bullet, idx) => (
              <li key={idx} className="flex gap-3 text-slate-600 text-sm leading-snug">
                <span className="text-indigo-500 font-bold">•</span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>

        {/* Description */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Product Description</h3>
            <button 
              onClick={() => copyToClipboard(listing.description, 'desc')}
              className="text-indigo-600 text-xs font-medium hover:underline"
            >
              {copied === 'desc' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="text-slate-600 text-sm whitespace-pre-wrap bg-slate-50 p-4 rounded-lg border border-slate-100 leading-relaxed italic">
            {listing.description}
          </div>
        </div>

        {/* Keywords */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">SEO Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {listing.searchTerms.map((term, idx) => (
              <span key={idx} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded border border-slate-200">
                {term}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
