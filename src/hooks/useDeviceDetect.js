import { useState, useEffect } from 'react';

export default function useDeviceDetect() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    const mobile = /android|webos|iphone|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
    const tablet = /ipad|tablet|playbook|silk/i.test(userAgent) ||
                   (mobile && window.innerWidth > 768);

    setIsMobile(mobile && !tablet);
    setIsTablet(tablet);
  }, []);

  return { isMobile, isTablet, isDesktop: !isMobile && !isTablet };
}
