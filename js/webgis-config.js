/**
 * WebGIS Configuration Settings
 * Centralized configuration for easy customization
 */

const WebGISConfig = {
    // Map configuration
    map: {
        minZoom: 1,
        maxZoom: 28,
        defaultZoom: 14,
        initialCenter: [-7.3125, 111.9140],  // Kediri coordinates
    },

    // UI configuration
    ui: {
        showWelcomePopup: true,
        welcomeTimeout: null,  // null = show until clicked, or time in ms
        enableAnimations: true,
        animationDuration: 300,
        notificationDuration: 3000,
    },

    // Layer configuration
    layers: {
        visibleByDefault: [
            'layer_Batas_Administrasi_1',
            'layer_Penggunaan_Lahan_2',
            'layer_AreaKomersial_3',
            'layer_AreaPublik_4',
            'layer_AreaPerumahan_5',
            'layer_Jaringan_Transportasi_6',
            'layer_AreaJangkauan400M_7',
            'layer_AreaJangkauan800M_8',
            'layer_HalteBUS_12'
        ],
    },

    // Search configuration
    search: {
        enabled: true,
        coordinateFormat: 'lat,lng',  // or 'lng,lat'
        defaultZoomOnSearch: 14,
        allowFreeTextSearch: false,
    },

    // Basemap configuration
    basemap: {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'ESRI Satellite',
        maxNativeZoom: 20,
    },

    // Export configuration
    export: {
        enableGeoJSONExport: true,
        enableCSVExport: false,
        enableKMLExport: false,
        enableImageExport: false,
        defaultFilename: 'jangkauan-halte-kediri',
    },

    // Statistics configuration
    statistics: {
        enableStatistics: true,
        updateInterval: 1000,  // ms
        displayMetrics: ['halte', 'area', 'active'],
    },

    // Accessibility
    accessibility: {
        enableKeyboardShortcuts: true,
        enableAriaLabels: true,
        enableHighContrast: false,
    },

    // Performance
    performance: {
        enableClusterMarkers: false,
        enableDataSimplification: false,
        maxFeaturesVisible: 10000,
    },

    // Colors and styling
    colors: {
        primary: '#38bdf8',      // Cyan
        secondary: '#94a3b8',    // Gray
        success: '#22c55e',      // Green
        error: '#ef4444',        // Red
        warning: '#f59e0b',      // Amber
        background: '#0f172a',   // Dark blue
        surface: '#1e293b',      // Lighter dark
        text: '#e2e8f0',         // Light text
        textSecondary: '#cbd5e1',// Secondary text
    },

    // Popup configuration
    popup: {
        maxHeight: 400,
        maxWidth: 300,
        closeButton: true,
        autoClose: true,
        autoCloseDelay: null,
    },

    // Measurement tool configuration
    measurement: {
        enabled: true,
        units: 'metric',  // 'metric' or 'imperial'
        precision: 2,
    },

    // Geolocation configuration
    geolocation: {
        enabled: true,
        timeout: 10000,
        enableHighAccuracy: true,
        maxZoom: 16,
    },

    // Data refresh configuration
    dataRefresh: {
        enabled: false,
        interval: 300000,  // 5 minutes
        method: 'GET',
        endpoints: {
            // 'layerName': 'url/to/data'
        },
    },

    // Logging configuration
    logging: {
        enabled: true,
        level: 'info',  // 'debug', 'info', 'warn', 'error'
        enableConsole: true,
        enableRemote: false,
        remoteEndpoint: '/api/logs',
    },

    // Regional settings
    regional: {
        language: 'id',  // 'id', 'en'
        dateFormat: 'DD/MM/YYYY',
        numberFormat: 'id-ID',  // Locale for number formatting
        timezone: 'Asia/Jakarta',
    },

    // Feature flags
    features: {
        enableSearch: true,
        enableFilter: true,
        enableExport: true,
        enablePrint: true,
        enableMeasure: true,
        enableDraw: false,
        enableAnalysis: false,
    },

    // API endpoints (if applicable)
    api: {
        baseUrl: '/api',
        endpoints: {
            layers: '/layers',
            features: '/features',
            search: '/search',
            analytics: '/analytics',
        },
        timeout: 30000,
    },

    // Social sharing
    sharing: {
        enabled: true,
        services: ['facebook', 'twitter', 'whatsapp', 'email'],
        shortenUrls: false,
    },

    // Mobile configuration
    mobile: {
        enableTouchZoom: true,
        enableDoubleTap: true,
        enablePinch: true,
        enableGeolocation: true,
    },
};

// Helper function to get config value
function getConfig(path, defaultValue = null) {
    const keys = path.split('.');
    let value = WebGISConfig;
    
    for (const key of keys) {
        if (value && typeof value === 'object' && key in value) {
            value = value[key];
        } else {
            return defaultValue;
        }
    }
    
    return value;
}

// Helper function to set config value
function setConfig(path, value) {
    const keys = path.split('.');
    let obj = WebGISConfig;
    
    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!(key in obj)) {
            obj[key] = {};
        }
        obj = obj[key];
    }
    
    obj[keys[keys.length - 1]] = value;
}

// Merge with custom config
function mergeConfig(customConfig) {
    function merge(target, source) {
        for (const key in source) {
            if (typeof source[key] === 'object' && !Array.isArray(source[key])) {
                if (!(key in target)) {
                    target[key] = {};
                }
                merge(target[key], source[key]);
            } else {
                target[key] = source[key];
            }
        }
    }
    
    merge(WebGISConfig, customConfig);
}

// Log configuration on load
if (getConfig('logging.enabled')) {
    console.log('[WebGIS] Configuration loaded:', WebGISConfig);
}

// Export functions
window.WebGISConfig = WebGISConfig;
window.getConfig = getConfig;
window.setConfig = setConfig;
window.mergeConfig = mergeConfig;
