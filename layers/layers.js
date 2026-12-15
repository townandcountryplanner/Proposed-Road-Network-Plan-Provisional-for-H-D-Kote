var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_VillageBoundary_3 = new ol.format.GeoJSON();
var features_VillageBoundary_3 = format_VillageBoundary_3.readFeatures(json_VillageBoundary_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VillageBoundary_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VillageBoundary_3.addFeatures(features_VillageBoundary_3);
var lyr_VillageBoundary_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VillageBoundary_3, 
                style: style_VillageBoundary_3,
                popuplayertitle: 'Village Boundary',
                interactive: true,
                title: '<img src="styles/legend/VillageBoundary_3.png" /> Village Boundary'
            });
var format_ProposedRoadsDissolvedWidth_4 = new ol.format.GeoJSON();
var features_ProposedRoadsDissolvedWidth_4 = format_ProposedRoadsDissolvedWidth_4.readFeatures(json_ProposedRoadsDissolvedWidth_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ProposedRoadsDissolvedWidth_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProposedRoadsDissolvedWidth_4.addFeatures(features_ProposedRoadsDissolvedWidth_4);
var lyr_ProposedRoadsDissolvedWidth_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProposedRoadsDissolvedWidth_4, 
                style: style_ProposedRoadsDissolvedWidth_4,
                popuplayertitle: 'Proposed Roads Dissolved Width',
                interactive: false,
                title: '<img src="styles/legend/ProposedRoadsDissolvedWidth_4.png" /> Proposed Roads Dissolved Width'
            });
var format_MajorExistingRoadsDissolvedWidth_5 = new ol.format.GeoJSON();
var features_MajorExistingRoadsDissolvedWidth_5 = format_MajorExistingRoadsDissolvedWidth_5.readFeatures(json_MajorExistingRoadsDissolvedWidth_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MajorExistingRoadsDissolvedWidth_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MajorExistingRoadsDissolvedWidth_5.addFeatures(features_MajorExistingRoadsDissolvedWidth_5);
var lyr_MajorExistingRoadsDissolvedWidth_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MajorExistingRoadsDissolvedWidth_5, 
                style: style_MajorExistingRoadsDissolvedWidth_5,
                popuplayertitle: 'Major Existing Roads Dissolved Width',
                interactive: false,
                title: '<img src="styles/legend/MajorExistingRoadsDissolvedWidth_5.png" /> Major Existing Roads Dissolved Width'
            });
var format_ProposedRoads_6 = new ol.format.GeoJSON();
var features_ProposedRoads_6 = format_ProposedRoads_6.readFeatures(json_ProposedRoads_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ProposedRoads_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProposedRoads_6.addFeatures(features_ProposedRoads_6);
var lyr_ProposedRoads_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProposedRoads_6, 
                style: style_ProposedRoads_6,
                popuplayertitle: 'Proposed Roads',
                interactive: true,
    title: 'Proposed Roads<br />\
    <img src="styles/legend/ProposedRoads_6_0.png" /> 18<br />\
    <img src="styles/legend/ProposedRoads_6_1.png" /> 24<br />\
    <img src="styles/legend/ProposedRoads_6_2.png" /> 30<br />\
    <img src="styles/legend/ProposedRoads_6_3.png" /> <br />' });
var format_ExistingMajorRoadsNHSH_7 = new ol.format.GeoJSON();
var features_ExistingMajorRoadsNHSH_7 = format_ExistingMajorRoadsNHSH_7.readFeatures(json_ExistingMajorRoadsNHSH_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ExistingMajorRoadsNHSH_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ExistingMajorRoadsNHSH_7.addFeatures(features_ExistingMajorRoadsNHSH_7);
var lyr_ExistingMajorRoadsNHSH_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ExistingMajorRoadsNHSH_7, 
                style: style_ExistingMajorRoadsNHSH_7,
                popuplayertitle: 'Existing Major Roads (NH/SH)',
                interactive: true,
    title: 'Existing Major Roads (NH/SH)<br />\
    <img src="styles/legend/ExistingMajorRoadsNHSH_7_0.png" /> 20<br />\
    <img src="styles/legend/ExistingMajorRoadsNHSH_7_1.png" /> 25<br />\
    <img src="styles/legend/ExistingMajorRoadsNHSH_7_2.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleSatelliteHybrid_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_VillageBoundary_3.setVisible(true);lyr_ProposedRoadsDissolvedWidth_4.setVisible(true);lyr_MajorExistingRoadsDissolvedWidth_5.setVisible(true);lyr_ProposedRoads_6.setVisible(true);lyr_ExistingMajorRoadsNHSH_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatelliteHybrid_1,lyr_GoogleSatellite_2,lyr_VillageBoundary_3,lyr_ProposedRoadsDissolvedWidth_4,lyr_MajorExistingRoadsDissolvedWidth_5,lyr_ProposedRoads_6,lyr_ExistingMajorRoadsNHSH_7];
lyr_VillageBoundary_3.set('fieldAliases', {'KGISVillag': 'KGISVillag', 'KGISVill_1': 'KGISVill_1', 'KGISVill_2': 'KGISVill_2', 'KGISHobliI': 'KGISHobliI', 'UniqueVill': 'UniqueVill', 'BhoomiVill': 'BhoomiVill', 'LGDGPCode': 'LGDGPCode', 'LGD_Villag': 'LGD_Villag', 'SHAPESTAr': 'SHAPESTAr', 'SHAPESTLe': 'SHAPESTLe', });
lyr_ProposedRoadsDissolvedWidth_4.set('fieldAliases', {'fid': 'fid', 'Id': 'Id', });
lyr_MajorExistingRoadsDissolvedWidth_5.set('fieldAliases', {'fid': 'fid', });
lyr_ProposedRoads_6.set('fieldAliases', {'Id': 'Id', 'ROW': 'ROW', 'Half ROW': 'Half ROW', });
lyr_ExistingMajorRoadsNHSH_7.set('fieldAliases', {'ROW': 'ROW', 'Road_Descr': 'Road_Descr', 'Half ROW': 'Half ROW', });
lyr_VillageBoundary_3.set('fieldImages', {'KGISVillag': 'TextEdit', 'KGISVill_1': 'TextEdit', 'KGISVill_2': 'TextEdit', 'KGISHobliI': 'Range', 'UniqueVill': 'TextEdit', 'BhoomiVill': 'TextEdit', 'LGDGPCode': 'TextEdit', 'LGD_Villag': 'TextEdit', 'SHAPESTAr': 'TextEdit', 'SHAPESTLe': 'TextEdit', });
lyr_ProposedRoadsDissolvedWidth_4.set('fieldImages', {'fid': 'TextEdit', 'Id': 'Range', });
lyr_MajorExistingRoadsDissolvedWidth_5.set('fieldImages', {'fid': 'TextEdit', });
lyr_ProposedRoads_6.set('fieldImages', {'Id': 'Range', 'ROW': 'TextEdit', 'Half ROW': 'TextEdit', });
lyr_ExistingMajorRoadsNHSH_7.set('fieldImages', {'ROW': 'TextEdit', 'Road_Descr': 'TextEdit', 'Half ROW': 'TextEdit', });
lyr_VillageBoundary_3.set('fieldLabels', {'KGISVillag': 'hidden field', 'KGISVill_1': 'hidden field', 'KGISVill_2': 'hidden field', 'KGISHobliI': 'hidden field', 'UniqueVill': 'hidden field', 'BhoomiVill': 'hidden field', 'LGDGPCode': 'hidden field', 'LGD_Villag': 'hidden field', 'SHAPESTAr': 'hidden field', 'SHAPESTLe': 'hidden field', });
lyr_ProposedRoadsDissolvedWidth_4.set('fieldLabels', {'fid': 'no label', 'Id': 'no label', });
lyr_MajorExistingRoadsDissolvedWidth_5.set('fieldLabels', {'fid': 'no label', });
lyr_ProposedRoads_6.set('fieldLabels', {'Id': 'hidden field', 'ROW': 'no label', 'Half ROW': 'hidden field', });
lyr_ExistingMajorRoadsNHSH_7.set('fieldLabels', {'ROW': 'no label', 'Road_Descr': 'hidden field', 'Half ROW': 'hidden field', });
lyr_ExistingMajorRoadsNHSH_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});