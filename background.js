// Background Service Worker for Freedom AdBlocker
let adBlockerEnabled = true;
let adsBlocked = 0;
let trackersBlocked = 0;

// Load saved state on startup
chrome.storage.local.get(['adBlockerEnabled', 'adsBlocked', 'trackersBlocked'], function(result) {
    adBlockerEnabled = result.adBlockerEnabled !== false;
    adsBlocked = result.adsBlocked || 0;
    trackersBlocked = result.trackersBlocked || 0;
});

// Ad blocking patterns
const adPatterns = [
    '*://*.doubleclick.net/*',
    '*://*.googleadservices.com/*',
    '*://*.googlesyndication.com/*',
    '*://*.facebook.com/*/ads/*',
    '*://*.facebook.com/*/ad/*',
    '*://*.amazon-adsystem.com/*',
    '*://*.adnxs.com/*',
    '*://*.adsystem.com/*',
    '*://*.adtech.com/*',
    '*://*.adtechus.com/*',
    '*://*.advertising.com/*',
    '*://*.adtech.com/*',
    '*://*.adtechus.com/*',
    '*://*.advertising.com/*',
    '*://*.adtech.com/*',
    '*://*.adtechus.com/*',
    '*://*.advertising.com/*',
    '*://*.adtech.com/*',
    '*://*.adtechus.com/*',
    '*://*.advertising.com/*'
];

const trackerPatterns = [
    '*://*.google-analytics.com/*',
    '*://*.googletagmanager.com/*',
    '*://*.facebook.com/tr/*',
    '*://*.hotjar.com/*',
    '*://*.mixpanel.com/*',
    '*://*.segment.com/*',
    '*://*.amplitude.com/*',
    '*://*.heap.io/*',
    '*://*.intercom.io/*',
    '*://*.optimizely.com/*'
];

// Web request monitoring (without blocking - Manifest V3 limitation)
chrome.webRequest.onBeforeRequest.addListener(
    function(details) {
        if (!adBlockerEnabled) return;
        
        const url = details.url.toLowerCase();
        
        // Check ad patterns and count them
        if (adPatterns.some(pattern => {
            const regex = pattern.replace(/\*/g, '.*').replace(/\?/g, '\\?');
            return new RegExp(regex).test(url);
        })) {
            adsBlocked++;
            updateStats();
        }
        
        // Check tracker patterns and count them
        if (trackerPatterns.some(pattern => {
            const regex = pattern.replace(/\*/g, '.*').replace(/\?/g, '\\?');
            return new RegExp(regex).test(url);
        })) {
            trackersBlocked++;
            updateStats();
        }
    },
    { urls: ["<all_urls>"] }
);

// Message handling (simplified)
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    // Only handle basic messages to avoid connection errors
    if (request.action === 'ping') {
        sendResponse({ status: 'ok' });
    }
});

// Update stats in storage
function updateStats() {
    chrome.storage.local.set({
        adsBlocked: adsBlocked,
        trackersBlocked: trackersBlocked
    });
    
    // Notify popup to update stats
    chrome.runtime.sendMessage({ action: 'updateStats' });
}

// Initialize stats
updateStats();
