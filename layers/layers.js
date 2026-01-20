var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaSumatera_1 = new ol.format.GeoJSON();
var features_DesaSumatera_1 = format_DesaSumatera_1.readFeatures(json_DesaSumatera_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSumatera_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSumatera_1.addFeatures(features_DesaSumatera_1);
var lyr_DesaSumatera_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSumatera_1, 
                style: style_DesaSumatera_1,
                popuplayertitle: 'Desa Sumatera',
                interactive: true,
                title: '<img src="styles/legend/DesaSumatera_1.png" /> Desa Sumatera'
            });
var format_JalanDesaGedongMeneng_2 = new ol.format.GeoJSON();
var features_JalanDesaGedongMeneng_2 = format_JalanDesaGedongMeneng_2.readFeatures(json_JalanDesaGedongMeneng_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaGedongMeneng_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaGedongMeneng_2.addFeatures(features_JalanDesaGedongMeneng_2);
var lyr_JalanDesaGedongMeneng_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaGedongMeneng_2, 
                style: style_JalanDesaGedongMeneng_2,
                popuplayertitle: 'Jalan Desa Gedong Meneng',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaGedongMeneng_2.png" /> Jalan Desa Gedong Meneng'
            });
var format_BangunanDesaGedongMeneng_3 = new ol.format.GeoJSON();
var features_BangunanDesaGedongMeneng_3 = format_BangunanDesaGedongMeneng_3.readFeatures(json_BangunanDesaGedongMeneng_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaGedongMeneng_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaGedongMeneng_3.addFeatures(features_BangunanDesaGedongMeneng_3);
var lyr_BangunanDesaGedongMeneng_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaGedongMeneng_3, 
                style: style_BangunanDesaGedongMeneng_3,
                popuplayertitle: 'Bangunan Desa Gedong Meneng',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaGedongMeneng_3.png" /> Bangunan Desa Gedong Meneng'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_DesaSumatera_1.setVisible(true);lyr_JalanDesaGedongMeneng_2.setVisible(true);lyr_BangunanDesaGedongMeneng_3.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_DesaSumatera_1,lyr_JalanDesaGedongMeneng_2,lyr_BangunanDesaGedongMeneng_3];
lyr_DesaSumatera_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_JalanDesaGedongMeneng_2.set('fieldAliases', {'id': 'id', 'NmJln': 'NmJln', });
lyr_BangunanDesaGedongMeneng_3.set('fieldAliases', {'id': 'id', 'NmBangnan': 'NmBangnan', 'keterangan': 'keterangan', 'foto': 'foto', });
lyr_DesaSumatera_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_JalanDesaGedongMeneng_2.set('fieldImages', {'id': 'TextEdit', 'NmJln': 'TextEdit', });
lyr_BangunanDesaGedongMeneng_3.set('fieldImages', {'id': 'TextEdit', 'NmBangnan': 'TextEdit', 'keterangan': 'TextEdit', 'foto': 'TextEdit', });
lyr_DesaSumatera_1.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_JalanDesaGedongMeneng_2.set('fieldLabels', {'id': 'no label', 'NmJln': 'no label', });
lyr_BangunanDesaGedongMeneng_3.set('fieldLabels', {'id': 'no label', 'NmBangnan': 'no label', 'keterangan': 'no label', 'foto': 'inline label - always visible', });
lyr_BangunanDesaGedongMeneng_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});