import React from 'react';

export interface FeaturePoint {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export enum DemoState {
  IDLE = 'IDLE',
  INPUT = 'INPUT',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
  APPLYING = 'APPLYING', // IDE only
  DONE = 'DONE',
}

export interface CodeSnippet {
  fileName: string;
  language: string;
  content: string;
}