# WebGIS Developer Guide

## Struktur File

```
qgis2web_2026_05_13-18_03_45_102069/
├── index.html                    # File utama aplikasi
├── README.md                     # Dokumentasi user
├── DEVELOPER.md                  # Dokumentasi developer (file ini)
├── css/
│   ├── qgis2web.css             # Styling utama qgis2web
│   ├── webgis-enhancements.css   # Styling tambahan & animasi
│   ├── leaflet.css              # Leaflet default styling
│   ├── leaflet-measure.css      # Measurement tool
│   └── [other CSS files]
├── js/
│   ├── leaflet.js               # Leaflet library
│   ├── webgis-helpers.js        # Utility functions
│   ├── qgis2web_expressions.js  # QGIS expressions
│   ├── labels.js                # Label positioning
│   ├── leaflet-measure.js       # Measurement tool
│   └── [other JS libraries]
├── data/
│   ├── Batas_Administrasi_1.js
│   ├── Penggunaan_Lahan_2.js
│   ├── AreaKomersial_3.js
│   ├── AreaPublik_4.js
│   ├── AreaPerumahan_5.js
│   ├── Jaringan_Transportasi_6.js
│   ├── AreaJangkauan400M_7.js
│   ├── AreaJangkauan800M_8.js
│   ├── PerumahanTerjangkauHalte_9.js
│   ├── KomersialTerjangkauHalte_10.js
│   ├── AreaPublikTerjangkauHalte_11.js
│   └── HalteBUS_12.js
├── images/
├── markers/
├── legend/
└── webfonts/
```

## Modifikasi Data

### Menambah Layer Baru

1. **Export dari QGIS sebagai GeoJSON**
   ```
   QGIS → Layer → Export as GeoJSON
   ```

2. **Konversi ke format data.js**
   ```javascript
   var json_NamaLayer = { /* GeoJSON data */ };
   ```

3. **Tambahkan ke index.html**
   ```html
   <script src="data/NamaLayer.js"></script>
   ```

4. **Tambahkan layer ke map di JavaScript**
   ```javascript
   var layer_NamaLayer = new L.geoJson(json_NamaLayer, {
       style: styleFunction,
       onEachFeature: popupFunction
   });
   ```

### Styling Layer

Setiap layer memiliki fungsi style:

```javascript
function style_LayerName_0() {
    return {
        pane: 'pane_LayerName',
        color: 'rgba(255,0,0,1.0)',      // Stroke color
        weight: 2,                        // Stroke weight
        opacity: 1,                       // Stroke opacity
        dashArray: '5, 5',               // Dash pattern (optional)
        lineCap: 'butt',
        lineJoin: 'miter',
        fill: true,
        fillOpacity: 0.7,
        fillColor: 'rgba(255,0,0,0.2)',  // Fill color
        interactive: true
    }
}
```

### Popup Content

Setiap layer memiliki fungsi popup:

```javascript
function pop_LayerName(feature, layer) {
    var popupContent = '<table>\
        <tr>\
            <th>Property Name</th>\
            <td>' + (feature.properties['PropertyKey'] !== null ? 
                autolinker.link(String(feature.properties['PropertyKey'])) : '') + '</td>\
        </tr>\
    </table>';
    
    var content = removeEmptyRowsFromPopupContent(popupContent, feature);
    layer.on('popupopen', function(e) {
        addClassToPopupIfMedia(content, e.popup);
    });
    layer.bindPopup(content, { maxHeight: 400 });
}
```

## Customization Tips

### 1. Mengubah Warna Tema

Edit CSS variables atau warna RGBA dalam `index.html` style tag:

```css
/* Warna tema utama */
--primary-color: #38bdf8;    /* Cyan */
--bg-dark: #0f172a;          /* Dark blue */
--text-light: #e2e8f0;       /* Light gray */
```

### 2. Mengubah Basemap

Di dalam kode JavaScript, cari:
```javascript
var layer_ESRISatellite_0 = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
);
```

Ganti URL untuk basemap yang berbeda:
```javascript
// OpenStreetMap
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'

// CartoDB
'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'

// Stamen Toner
'https://stamen-tiles-{s}.a.ssl.fastly.net/toner/{z}/{x}/{y}.png'
```

### 3. Menambah Control Baru

```javascript
// Tambahkan di akhir initialization code
L.control.custom({
    position: 'topleft',
    content: '<button id="custom-btn">Custom Button</button>'
}).addTo(map);

document.getElementById('custom-btn').addEventListener('click', function() {
    // Action
});
```

### 4. Event Listeners

```javascript
// Ketika map di-zoom
map.on('zoomend', function() {
    console.log('Current zoom: ' + map.getZoom());
});

// Ketika layer di-click
layer.on('click', function(e) {
    console.log('Feature clicked:', e.layer.feature);
});

// Ketika area di-drag
map.on('dragend', function() {
    console.log('Map moved');
});
```

## Advanced Features

### Menambah Filter Layer

```javascript
function filterLayerByProperty(layer, property, value) {
    layer.setFilter(feature => {
        return feature.properties[property] === value;
    });
}

// Penggunaan
filterLayerByProperty(layer_AreaKomersial_3, 'NAMZON', 'Central Business District');
```

### Menambah Search Feature

```javascript
function searchFeatures(layers, searchTerm) {
    let results = [];
    
    layers.forEach(layer => {
        if (layer.getLayers) {
            layer.getLayers().forEach(feature => {
                if (feature.feature) {
                    Object.values(feature.feature.properties).forEach(val => {
                        if (val && val.toString().toLowerCase().includes(searchTerm.toLowerCase())) {
                            results.push(feature);
                        }
                    });
                }
            });
        }
    });
    
    return results;
}
```

### Menambah Clustering

```javascript
// Tambahkan library: Leaflet.markercluster
<script src="js/leaflet.markercluster.js"></script>
<link href="css/MarkerCluster.css" rel="stylesheet" />

// Gunakan:
var markers = L.markerClusterGroup();
layer_HalteBUS_12.addTo(markers);
markers.addTo(map);
```

### Export ke Format Lain

```javascript
// Export to KML
function exportToKML(layer) {
    var kml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    kml += '<kml xmlns="http://www.opengis.net/kml/2.2">\n';
    kml += '<Document>\n';
    
    if (layer.toGeoJSON) {
        var geojson = layer.toGeoJSON();
        // Convert GeoJSON to KML...
    }
    
    kml += '</Document>\n</kml>';
    
    // Download KML
    var dataBlob = new Blob([kml], {type: 'application/vnd.google-earth.kml+xml'});
    var url = URL.createObjectURL(dataBlob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'export.kml';
    link.click();
}
```

## Performance Optimization

### 1. Lazy Load Layers

```javascript
var lazyLayers = {
    'layer_AreaJangkauan400M_7': false,
    'layer_AreaJangkauan800M_8': false
};

function loadLayerOnDemand(layerName) {
    if (!lazyLayers[layerName]) {
        map.addLayer(window[layerName]);
        lazyLayers[layerName] = true;
    }
}
```

### 2. Feature Simplification

```javascript
function simplifyGeoJSON(geojson, tolerance = 0.01) {
    // Kurangi jumlah coordinate points
    // Gunakan library seperti simplify.js
}
```

### 3. Data Clustering Server-Side

Untuk dataset besar, gunakan server-side clustering:
- Vector Tiles (MVT format)
- GeoJSON dengan tile indexes
- WMS dengan server-side rendering

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Dependencies

- **Leaflet.js** v1.7+ - Mapping library
- **QGIS2Web** - Export tool
- **Autolinker.js** - Link detection
- **Labelgun.js** - Label positioning
- **Leaflet plugins**:
  - Leaflet.measure
  - Leaflet.hash
  - Leaflet.rotatedMarker
  - Leaflet.pattern

## Debugging

### Enable Console Logging

```javascript
// Gunakan MapLogger dari webgis-helpers.js
MapLogger.log('Message here', object);
MapLogger.error('Error message', error);
MapLogger.warn('Warning message');
MapLogger.info('Info message');
```

### Browser DevTools Tips

```javascript
// Di console:
map.getZoom()              // Get current zoom
map.getBounds()            // Get visible bounds
map.getCenter()            // Get center coordinates
map.getLayers()            // List all layers
layer_AreaKomersial_3.getLayers().length  // Feature count
```

## Further Resources

- [Leaflet Documentation](https://leafletjs.com/reference.html)
- [GeoJSON Specification](https://geojson.org/)
- [QGIS Documentation](https://docs.qgis.org/)
- [QGIS2Web Documentation](https://github.com/qgis2web/qgis2web)
- [Leaflet Plugins](https://leafletjs.com/plugins.html)

## License & Attribution

Aplikasi ini menggunakan:
- QGIS2Web (exportnya)
- Leaflet.js (MIT License)
- ESRI Satellite Imagery (Attribution required)
- OpenStreetMap data

Pastikan untuk menampilkan attributions yang sesuai.

---

**Happy Mapping!** 🗺️
