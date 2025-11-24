import React from 'react';
import { FeaturePoint } from '../types';

export const FeatureCard: React.FC<FeaturePoint & { delay?: number }> = ({ title, description, icon: Icon, delay = 0 }) => {
  return (
    <div 
      className="group relative bg-surface border border-white/5 p-8 rounded-2xl hover:border-white/10 transition-all duration-500 overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Hover Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      <div className="absolute -inset-px bg-gradient-to-r from-primary/30 to-accent/30 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500 -z-10"></div>
      
      <div className="w-14 h-14 bg-zinc-800/50 border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:border-primary/30 group-hover:text-white transition-all duration-300 text-gray-300 relative z-10 shadow-lg">
        <Icon size={28} />
      </div>
      
      <h3 className="text-xl font-bold text-white mb-3 relative z-10 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-sm relative z-10 group-hover:text-gray-300 transition-colors">
        {description}
      </p>
    </div>
  );
};