import React from 'react';
import Interactive3DViewer from '../components/Interactive3DViewer';
import PostureVisualizer from '../components/PostureVisualizer';
import ProductConfigurator from '../components/ProductConfigurator';
import FinalCTA from '../components/FinalCTA';

export default function ProductPage({ onOpenEnquire }) {
  return (
    <main id="main-content" aria-label="Product" className="pt-16">
      {/* Banner */}
      <div className="bg-[#F7F6F2] border-b border-[#D9D8D2] py-16 md:py-20">
        <div className="container-editorial">
          <p className="text-label text-[#6F746E] mb-4">
            Product Specification
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171817] leading-tight max-w-2xl">
            The design, in detail.
          </h1>
        </div>
      </div>

      <Interactive3DViewer onOpenEnquire={onOpenEnquire} hideHeader={true} />
      <PostureVisualizer />
      <ProductConfigurator onOpenEnquire={onOpenEnquire} />
      <FinalCTA onOpenEnquire={onOpenEnquire} />
    </main>
  );
}
