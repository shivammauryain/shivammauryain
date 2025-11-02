// Analytics tracking utilities
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, properties);
  }
};

export const trackPageView = (path: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', 'G-XXXXXXXXXX', {
      page_path: path,
    });
  }
};

// Track common portfolio interactions
export const trackProjectClick = (projectName: string) => {
  trackEvent('project_click', { project_name: projectName });
};

export const trackResumeDownload = () => {
  trackEvent('resume_download');
};

export const trackContactClick = (method: string) => {
  trackEvent('contact_click', { method });
};

export const trackSocialClick = (platform: string) => {
  trackEvent('social_click', { platform });
};