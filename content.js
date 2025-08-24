// Content Script for Freedom AdBlocker
(function() {
    'use strict';
    
    let adBlockerEnabled = true;
    
    // Load saved state
    chrome.storage.local.get(['adBlockerEnabled'], function(result) {
        adBlockerEnabled = result.adBlockerEnabled !== false;
    });
    
            // Ad selectors to hide
        const adSelectors = [
            '[id*="google_ads"]',
            '[id*="ad-"]',
            '[id*="-ad"]',
            '[class*="google_ads"]',
            '[class*="ad-"]',
            '[class*="-ad"]',
            '[class*="advertisement"]',
            '[class*="adsense"]',
            '[class*="banner"]',
            '[class*="sponsor"]',
            '[class*="promo"]',
            '[data-ad]',
            '[data-ads]',
            '[data-advertisement]',
            'iframe[src*="doubleclick"]',
            'iframe[src*="googleadservices"]',
            'iframe[src*="googlesyndication"]',
            'iframe[src*="adnxs"]',
            'iframe[src*="amazon-adsystem"]',
            'iframe[src*="googletagmanager"]',
            'iframe[src*="facebook"]',
            'iframe[src*="analytics"]',
            'div[aria-label*="ad"]',
            'div[aria-label*="advertisement"]',
            'ins.adsbygoogle',
            'div[id*="div-gpt-ad"]',
            'div[class*="gpt-ad"]',
            'div[id*="google_ads_iframe"]',
            'div[class*="ad-container"]',
            'div[class*="ad-wrapper"]',
            'div[class*="advertisement"]',
            'div[class*="ads-container"]',
            'div[class*="ads-wrapper"]',
            'div[class*="banner-ad"]',
            'div[class*="sponsored-content"]',
            'div[class*="promoted-content"]',
            'div[class*="advertisement"]',
            'div[class*="adsense"]',
            'div[class*="banner"]',
            'div[class*="sponsor"]',
            'div[class*="promo"]',
            'div[class*="advertisement"]',
            'div[class*="adsense"]',
            'div[class*="banner"]',
            'div[class*="sponsor"]',
            'div[class*="promo"]'
        ];
    
    // Tracker selectors
    const trackerSelectors = [
        '[class*="analytics"]',
        '[class*="tracking"]',
        '[class*="pixel"]',
        '[class*="beacon"]',
        'img[src*="pixel"]',
        'img[src*="tracking"]',
        'img[src*="analytics"]',
        'script[src*="google-analytics"]',
        'script[src*="googletagmanager"]',
        'script[src*="facebook"]',
        'script[src*="hotjar"]',
        'script[src*="mixpanel"]'
    ];
    
    // Hide elements function
    function hideElements(selectors, type) {
        if (!adBlockerEnabled) return;
        
        selectors.forEach(selector => {
            try {
                const elements = document.querySelectorAll(selector);
                elements.forEach(element => {
                    if (element && !element.dataset.freedomAdblocker) {
                        element.dataset.freedomAdblocker = type;
                        element.style.setProperty('display', 'none', 'important');
                        element.style.setProperty('visibility', 'hidden', 'important');
                        element.style.setProperty('opacity', '0', 'important');
                        element.style.setProperty('position', 'absolute', 'important');
                        element.style.setProperty('left', '-9999px', 'important');
                        element.style.setProperty('top', '-9999px', 'important');
                        element.style.setProperty('width', '0', 'important');
                        element.style.setProperty('height', '0', 'important');
                        element.style.setProperty('overflow', 'hidden', 'important');
                        element.style.setProperty('pointer-events', 'none', 'important');
                        element.style.setProperty('user-select', 'none', 'important');
                        element.style.setProperty('z-index', '-9999', 'important');
                    }
                });
            } catch (e) {
                // Silently handle selector errors
            }
        });
    }
    
    // Remove ad elements
    function removeAds() {
        hideElements(adSelectors, 'ad');
        hideElements(trackerSelectors, 'tracker');
    }
    
    // Initial cleanup
    removeAds();
    
    // Watch for new elements
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                // Small delay to ensure elements are fully rendered
                setTimeout(removeAds, 100);
            }
        });
    });
    
    // Start observing
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
    
    // Simplified message handling to avoid connection errors
    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
        if (request.action === 'ping') {
            sendResponse({ status: 'ok' });
        }
    });
    
    // Clean up on page unload
    window.addEventListener('beforeunload', function() {
        observer.disconnect();
    });
    
})();
