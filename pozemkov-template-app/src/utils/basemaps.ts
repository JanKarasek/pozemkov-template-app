import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import TileWMS from "ol/source/TileWMS";
;
import { WMTS, XYZ } from 'ol/source';
import WMTSTileGrid from "ol/tilegrid/WMTS";


export const baseMapOSM = new TileLayer({
    source: new OSM()
});

export const baseMapOrto = new TileLayer({
            source: new TileWMS({
                url: 'https://ags.cuzk.cz/arcgis1/services/ORTOFOTO/MapServer/WMSServer',
                crossOrigin: 'anonymous',
                attributions: '© ČÚZK | © ČÚZK',
                params: {
                    LAYERS: '0',
                    FORMAT: 'image/jpeg',
                    CRS: 'EPSG:5514'
                },
                serverType: 'mapserver'
            })
        })

export const baseMapKatastr = new TileLayer({
    source: new TileWMS({
        url: 'https://services.cuzk.cz/wms/local-km-wms.asp',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            'LAYERS': 'RST_KN,RST_KMD,omp,parcelni_cisla,obrazy_parcel,hranice_parcel,dalsi_p_mapy',
            'FORMAT': 'image/png',
            'CRS': 'EPSG:102067',
            'TRANSPARENT': 'TRUE',
            'VERSION': '1.3.0'
        },
        serverType: 'mapserver'
    })
})

export const baseMapKatastrInverzni = new TileLayer({
    source: new TileWMS({
        url: 'https://services.cuzk.cz/wms/local-km-wms.asp',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            'LAYERS': 'RST_KN_I,RST_KMD_I,omp_i,parcelni_cisla_i,obrazy_parcel_i,hranice_parcel_i,dalsi_p_mapy_i',
            'FORMAT': 'image/png',
            'CRS': 'EPSG:102067',
            'TRANSPARENT': 'TRUE',
            'VERSION': '1.3.0'
        },
        serverType: 'mapserver'
    })
})

export const baseMapSlope = new TileLayer({
    source: new TileWMS({
        url: 'https://ags.cuzk.cz/arcgis2/services/dmr5g/ImageServer/WMSServer',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            'LAYERS': 'dmr5g:SlopeRGBMap',
            'FORMAT': 'image/png',
            'CRS': 'EPSG::5514',
        }
    })
})

export const baseMapAspect = new TileLayer({
    source: new TileWMS({
        url: 'https://ags.cuzk.cz/arcgis2/services/dmr5g/ImageServer/WMSServer',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            'LAYERS': 'dmr5g:AspectRGBMap',
            'FORMAT': 'image/png',
            'CRS': 'EPSG::5514',
        }
    })
})

export const baseMapHillshade = new TileLayer({
    source: new TileWMS({
        url: 'https://ags.cuzk.cz/arcgis2/services/dmr5g/ImageServer/WMSServer',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            'LAYERS': 'dmr5g:GrayscaleHillshade',
            'FORMAT': 'image/png',
            'CRS': 'EPSG::5514',
        }
    })
})

export const baseMapZTM = new TileLayer({
    source: new WMTS({
        url: 'https://ags.cuzk.cz/arcgis1/rest/services/ZTM/MapServer/WMTS?',
        layer: 'ZTM',
        style: 'default',
        format: 'image/png32',  // Nebo změňte podle potřeby na PNG32, PNG24, apod.
        matrixSet: 'default028mm',
        tileGrid: new WMTSTileGrid({
            origin: [-925000.0, -920000.0],  // Origin
            resolutions: [
                2048.260096520193, 1024.1300482600966, 512.0650241300483, 
                256.03251206502415, 128.01625603251208, 64.00812801625604, 
                32.00406400812802, 16.00203200406401, 8.001016002032005, 
                4.000508001016002, 2.000254000508001, 1.0001270002540006, 
                0.5000635001270003, 0.25003175006350015
            ],  // Rozlišení odpovídající Level ID
            matrixIds: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'],  // Matrice
            tileSize: [256, 256],  // Velikost dlaždice
            extent: [-930992.7133899983, -1266013.2819452237, -403858.39160999836, -896232.489054776],  // Plný rozsah (Full Extent)
        }),
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
    })
});

export const baseMapKraje = new TileLayer({
    source: new TileWMS({
        url: 'https://services.cuzk.cz/wms/inspire-au-wms.asp',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            'LAYERS': 'AU.2ndOrder.Kraj.AdministrativeBoundary',
            'FORMAT': 'image/png',
            'CRS': 'EPSG:102067',
            'TRANSPARENT': 'TRUE',
            'VERSION': '1.3.0'
        },
        serverType: 'mapserver'
    }),
    opacity: 0.8
})

export const baseMapOkresy = new TileLayer({
    source: new TileWMS({
        url: 'https://services.cuzk.cz/wms/inspire-au-wms.asp',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            'LAYERS': 'AU.3rdOrder.Okres.AdministrativeBoundary',
            'FORMAT': 'image/png',
            'CRS': 'EPSG:102067',
            'TRANSPARENT': 'TRUE',
            'VERSION': '1.3.0'
        },
        serverType: 'mapserver'
    }),
    opacity: 0.8
})

export const baseMapObce = new TileLayer({
    source: new TileWMS({
        url: 'https://services.cuzk.cz/wms/inspire-au-wms.asp',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            'LAYERS': 'AU.4thOrder.Obec.AdministrativeBoundary,AU.4thOrder.Obec.AdministrativeUnitLabel',
            'FORMAT': 'image/png',
            'CRS': 'EPSG:102067',
            'TRANSPARENT': 'TRUE',
            'VERSION': '1.3.0'
        },
        serverType: 'mapserver'
    }),
    opacity: 1
})

export const baseMapNesouladOrto = new TileLayer({
    source: new TileWMS({
        url: 'https://services.cuzk.cz/wms/local-km-wms.asp',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            'LAYERS': 'nemovitosti_nesoulady',
            'FORMAT': 'image/png',
            'CRS': 'EPSG:102067',
            'TRANSPARENT': 'TRUE',
            'VERSION': '1.3.0'
        },
        serverType: 'mapserver'
    }),
    zIndex: 5,
    opacity: 1
})

import TileArcGISRest from 'ol/source/TileArcGISRest';


export const baseMapGeonames = new TileLayer({
    source: new TileArcGISRest({
        url: 'https://ags.cuzk.cz/arcgis/rest/services/GEONAMES/Geonames/MapServer',
        params: {
            'LAYERS': 'show:0,1',
            'TRANSPARENT': 'TRUE',
            'FORMAT': 'png32',
        }
    }),
    opacity: 1,
    zIndex: 5
});

export const ortoHisotric21To22 = new TileLayer({
    source: new TileWMS({
        url: 'https://geoportal.cuzk.cz/WMS_ORTOFOTO_ARCHIV/WMService.aspx?',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            LAYERS: '2021,2022',
            FORMAT: 'image/jpeg',
            CRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
})

export const ortoHisotric19To20 = new TileLayer({
    source: new TileWMS({
        url: 'https://geoportal.cuzk.cz/WMS_ORTOFOTO_ARCHIV/WMService.aspx?',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            LAYERS: '2019,2020',
            FORMAT: 'image/jpeg',
            CRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
})

export const ortoHisotric17To18 = new TileLayer({
    source: new TileWMS({
        url: 'https://geoportal.cuzk.cz/WMS_ORTOFOTO_ARCHIV/WMService.aspx?',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            LAYERS: '2017,2018',
            FORMAT: 'image/jpeg',
            CRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
})

export const ortoHisotric15To16 = new TileLayer({
    source: new TileWMS({
        url: 'https://geoportal.cuzk.cz/WMS_ORTOFOTO_ARCHIV/WMService.aspx?',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            LAYERS: '2015,2016',
            FORMAT: 'image/jpeg',
            CRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
})

export const ortoHisotric13To14 = new TileLayer({
    source: new TileWMS({
        url: 'https://geoportal.cuzk.cz/WMS_ORTOFOTO_ARCHIV/WMService.aspx?',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            LAYERS: '2013,2014',
            FORMAT: 'image/jpeg',
            CRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
})

export const ortoHisotric12to13 = new TileLayer({
    source: new TileWMS({
        url: 'https://geoportal.cuzk.cz/WMS_ORTOFOTO_ARCHIV/WMService.aspx?',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            LAYERS: '2012,2013',
            FORMAT: 'image/jpeg',
            CRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
})

export const ortoHisotric9To11 = new TileLayer({
    source: new TileWMS({
        url: 'https://geoportal.cuzk.cz/WMS_ORTOFOTO_ARCHIV/WMService.aspx?',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            LAYERS: '2009,2010,2011',
            FORMAT: 'image/jpeg',
            CRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
})

export const ortoHisotric6To8 = new TileLayer({
    source: new TileWMS({
        url: 'https://geoportal.cuzk.cz/WMS_ORTOFOTO_ARCHIV/WMService.aspx?',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            LAYERS: '2006,2007,2008',
            FORMAT: 'image/jpeg',
            CRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
})

export const ortoHisotric3To5 = new TileLayer({
    source: new TileWMS({
        url: 'https://geoportal.cuzk.cz/WMS_ORTOFOTO_ARCHIV/WMService.aspx?',
        crossOrigin: 'anonymous',
        attributions: '© ČÚZK | © ČÚZK',
        params: {
            LAYERS: '2003,2004,2005',
            FORMAT: 'image/jpeg',
            CRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
})

export const ortoHistoric1947To1958 = new TileLayer({
    source: new TileWMS({
        url: 'https://gis.cenia.cz/mapcache/ortofotomapa_historicka/?',
        crossOrigin: 'anonymous',
        attributions: '© CENIA',
        params: {
            LAYERS: 'orto',
            FORMAT: 'image/jpeg',
            SRS: 'EPSG:5514'
        },
        serverType: 'mapserver'
    })
});

export const ortoHistoric1869To1885 = new TileLayer({
    source: new WMTS({
        url: 'http://gis.cenia.cz/mapcache/III_vojenske_mapovani/wmts?',
        layer: 'III_vojenske_mapovani',
        style: 'default',
        format: 'image/jpgpng',
        matrixSet: 'jtsk:epsg:5514',
        tileGrid: new WMTSTileGrid({
            origin: [-925000.0, -920000.0],
            resolutions: [
                1022.928, 511.464, 255.732,
                127.866, 63.933, 31.9665,
                15.98325, 7.991625, 3.9958125,
                1.99790625, 0.998953125, 0.4994765625,
                0.24973828125
            ],
            matrixIds: [
                '0','1','2','3','4','5','6','7','8','9','10','11','12'
            ],
            tileSize: [512, 512],
            extent: [-925000.0, -1444353.536, -400646.464, -920000.0]
        }),
        crossOrigin: 'anonymous',
        attributions: '© CENIA'
    })
});

export const ortoHistoric1836To1852 = new TileLayer({
    source: new WMTS({
        url: 'http://gis.cenia.cz/mapcache/II_vojenske_mapovani/wmts?',
        layer: 'II_vojenske_mapovani',
        style: 'default',
        format: 'image/jpgpng',
        matrixSet: 'jtsk:epsg:5514',
        tileGrid: new WMTSTileGrid({
            origin: [-925000.0, -920000.0],
            resolutions: [
                1022.928, 511.464, 255.732,
                127.866, 63.933, 31.9665,
                15.98325, 7.991625, 3.9958125,
                1.99790625, 0.998953125, 0.4994765625,
                0.24973828125
            ],
            matrixIds: [
                '0','1','2','3','4','5','6','7','8','9','10','11','12'
            ],
            tileSize: [512, 512],
            extent: [-925000.0, -1444353.536, -400646.464, -920000.0]
        }),
        crossOrigin: 'anonymous',
        attributions: '© CENIA'
    })
});

export const baseMapCarto = new TileLayer({
    source: new XYZ({
        url: "https://{a-d}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
        attributions: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 20,
    })
})