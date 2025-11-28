import * as amplitude from '@amplitude/analytics-browser';

let isInitialized = false;

export const initAmplitude = () => {
  if (!isInitialized && typeof window !== 'undefined') {
    const apiKey = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY || 'YOUR_AMPLITUDE_API_KEY';

    amplitude.init(apiKey, undefined, {
      autocapture: {
        pageViews: {
          trackOn: 'attribution',
        },
      },
    });

    isInitialized = true;
    console.log('Amplitude initialized');
  }
};

export const trackEvent = (eventName, eventProperties = {}) => {
  if (typeof window !== 'undefined') {
    amplitude.track(eventName, eventProperties);
  }
};

export const identifyUser = (userId, userProperties = {}) => {
  if (typeof window !== 'undefined') {
    const identifyEvent = new amplitude.Identify();

    Object.keys(userProperties).forEach((key) => {
      identifyEvent.set(key, userProperties[key]);
    });

    amplitude.setUserId(userId);
    amplitude.identify(identifyEvent);
  }
};

export const setUserProperties = (properties) => {
  if (typeof window !== 'undefined') {
    const identifyEvent = new amplitude.Identify();

    Object.keys(properties).forEach((key) => {
      identifyEvent.set(key, properties[key]);
    });

    amplitude.identify(identifyEvent);
  }
};

export { amplitude };
