/**
 * WebGIS Helper Functions
 * Useful utilities for map interactions and data handling
 */

// Toast notification system
function showNotification(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, duration);
}

// Format number with thousands separator
function formatNumber(num) {
    if (!num) return '0';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Format area with appropriate units
function formatArea(squareMeters) {
    if (squareMeters >= 1000000) {
        return (squareMeters / 1000000).toFixed(2) + ' km²';
    } else if (squareMeters >= 10000) {
        return (squareMeters / 10000).toFixed(2) + ' ha';
    } else {
        return formatNumber(Math.round(squareMeters)) + ' m²';
    }
}

// Format distance with appropriate units
function formatDistance(meters) {
    if (meters >= 1000) {
        return (meters / 1000).toFixed(2) + ' km';
    } else {
        return formatNumber(Math.round(meters)) + ' m';
    }
}

// Calculate bounds of multiple features
function calculateBounds(features) {
    let minLat = Infinity;
    let maxLat = -Infinity;
    let minLng = Infinity;
    let maxLng = -Infinity;

    features.forEach(feature => {
        if (feature.geometry) {
            if (feature.geometry.type === 'Point') {
                const [lng, lat] = feature.geometry.coordinates;
                minLat = Math.min(minLat, lat);
                maxLat = Math.max(maxLat, lat);
                minLng = Math.min(minLng, lng);
                maxLng = Math.max(maxLng, lng);
            } else if (feature.geometry.coordinates) {
                // For other geometry types, recursively find all coordinates
                function traverseCoordinates(coords) {
                    if (Array.isArray(coords[0])) {
                        coords.forEach(c => traverseCoordinates(c));
                    } else if (typeof coords[0] === 'number') {
                        const [lng, lat] = coords;
                        minLat = Math.min(minLat, lat);
                        maxLat = Math.max(maxLat, lat);
                        minLng = Math.min(minLng, lng);
                        maxLng = Math.max(maxLng, lng);
                    }
                }
                traverseCoordinates(feature.geometry.coordinates);
            }
        }
    });

    if (minLat === Infinity) return null;
    return [[minLat, minLng], [maxLat, maxLng]];
}

// Export data to CSV
function exportToCSV(data, filename = 'data.csv') {
    let csv = 'data:text/csv;charset=utf-8,';
    
    if (Array.isArray(data) && data.length > 0) {
        // Get headers from first object
        const headers = Object.keys(data[0]);
        csv += headers.join(',') + '\n';
        
        // Add data rows
        data.forEach(row => {
            const values = headers.map(h => {
                const val = row[h];
                // Escape quotes and wrap in quotes if contains comma
                if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
                    return '"' + val.replace(/"/g, '""') + '"';
                }
                return val;
            });
            csv += values.join(',') + '\n';
        });
    }
    
    const encodedUri = encodeURI(csv);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('Failed to copy', 'error');
    });
}

// Get current map view as string
function getMapViewString(map) {
    if (!map) return '';
    const center = map.getCenter();
    const zoom = map.getZoom();
    return `${center.lat.toFixed(4)},${center.lng.toFixed(4)},${zoom}`;
}

// Share map view (create shareable link)
function generateShareLink(baseUrl = window.location.origin) {
    const mapData = getMapViewString(window.map || null);
    if (mapData) {
        const params = new URLSearchParams({ view: mapData });
        return `${baseUrl}?${params.toString()}`;
    }
    return baseUrl;
}

// Get features within bounds
function getFeaturesInBounds(layer, bounds) {
    const features = [];
    if (layer.eachLayer) {
        layer.eachLayer(sublayer => {
            if (sublayer.feature && bounds.contains(sublayer.getLatLng ? sublayer.getLatLng() : [0, 0])) {
                features.push(sublayer.feature);
            }
        });
    }
    return features;
}

// Filter features by property value
function filterFeatures(features, property, value) {
    return features.filter(f => {
        if (f.properties && f.properties[property]) {
            return f.properties[property].toString().toLowerCase() === value.toString().toLowerCase();
        }
        return false;
    });
}

// Get unique values of a property
function getUniqueValues(features, property) {
    const values = new Set();
    features.forEach(f => {
        if (f.properties && f.properties[property]) {
            values.add(f.properties[property]);
        }
    });
    return Array.from(values).sort();
}

// Generate feature statistics
function generateStatistics(features) {
    const stats = {
        total: features.length,
        byType: {},
        properties: {}
    };

    features.forEach(f => {
        if (f.geometry && f.geometry.type) {
            stats.byType[f.geometry.type] = (stats.byType[f.geometry.type] || 0) + 1;
        }
        if (f.properties) {
            Object.keys(f.properties).forEach(prop => {
                if (!stats.properties[prop]) {
                    stats.properties[prop] = new Set();
                }
                stats.properties[prop].add(f.properties[prop]);
            });
        }
    });

    return stats;
}

// Print map
function printMap(title = 'WebGIS Map') {
    const printWindow = window.open('', '', 'width=800,height=600');
    const mapElement = document.getElementById('map');
    
    if (mapElement && printWindow) {
        printWindow.document.write(`
            <html>
            <head>
                <title>${title}</title>
                <style>
                    body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
                    h1 { margin: 0 0 20px 0; }
                    .map-container { width: 100%; height: 600px; }
                    .info { margin-top: 20px; font-size: 12px; color: #666; }
                </style>
            </head>
            <body>
                <h1>${title}</h1>
                <p>Generated: ${new Date().toLocaleString()}</p>
                <p>Map data cannot be printed directly. Please use "Print as PDF" from your browser.</p>
                <div class="info">
                    <strong>Map Information:</strong><br>
                    Zoom Level: ${window.map ? window.map.getZoom() : 'N/A'}<br>
                    Center: ${getMapViewString(window.map)}
                </div>
            </body>
            </html>
        `);
        printWindow.document.close();
        setTimeout(() => printWindow.print(), 500);
    }
}

// Debounce function for search/filter operations
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Distance calculation (Haversine formula)
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c * 1000; // Return in meters
}

// Console logging helper
const MapLogger = {
    log: function(message, data = null) {
        console.log(`[WebGIS] ${message}`, data || '');
    },
    error: function(message, error = null) {
        console.error(`[WebGIS ERROR] ${message}`, error || '');
    },
    warn: function(message, data = null) {
        console.warn(`[WebGIS WARNING] ${message}`, data || '');
    },
    info: function(message, data = null) {
        console.info(`[WebGIS INFO] ${message}`, data || '');
    }
};

// Initialize all helpers
MapLogger.log('WebGIS Helper Functions Loaded');
