<script lang="ts">
    // Svelte a SvelteKit
    import { onMount } from 'svelte';
    import { fly, slide } from 'svelte/transition';
    import { quintOut } from 'svelte/easing';

    // OpenLayers
    import 'ol/ol.css';
    import Map from 'ol/Map';
    import View from 'ol/View';
    import { Tile as TileLayer, Vector as VectorLayer, VectorImage as VectorImageLayer } from 'ol/layer';
    import { TileWMS, Vector as VectorSource, XYZ } from 'ol/source';
    import { FullScreen, defaults as defaultControls } from 'ol/control.js';
    import { Draw, Modify } from 'ol/interaction.js';
    import { get as getProjection, transform } from 'ol/proj';
    import proj4 from 'proj4';
    import { register } from 'ol/proj/proj4.js';
    import Feature from 'ol/Feature';
    import { LineString, Point, Polygon } from 'ol/geom';
    import Style from 'ol/style/Style';
    import Fill from 'ol/style/Fill';
    import Stroke from 'ol/style/Stroke';
    import Text from 'ol/style/Text';

    // Komponenty a UI
    import Icon from '@iconify/svelte';
    import { Accordion, AccordionItem, getModalStore, popup, type ModalSettings } from '@skeletonlabs/skeleton';
    import SearchPlace from './SearchPlace.svelte';
    import SwitchBaseMap from './map/SwitchBaseMap.svelte';
    import SwitchCurrentOrtoYear from './map/SwitchCurrentOrtoYear.svelte';
    import Measurment from './map/Measurement.svelte';

    // Definice podkladových map
    import {
        baseMapOSM,
        baseMapKatastr,
        baseMapOrto,
        baseMapCarto,
        ortoHisotric21To22,
        ortoHisotric19To20,
        ortoHisotric17To18,
        ortoHisotric15To16,
        ortoHisotric13To14,
        ortoHisotric12to13,
        ortoHisotric9To11,
        ortoHisotric6To8,
        ortoHisotric3To5,
        ortoHistoric1947To1958,
        ortoHistoric1869To1885,
        ortoHistoric1836To1852
    } from '../../utils/basemaps';

    // Funkce pro měření
    import { defStyle, labelStyle, tipStyle, modifyStyle, segmentStyle, formatLength, formatArea } from '../../utils/measurement';
	import Circle from 'ol/style/Circle';


    // --- KONFIGURACE MAPY ---
    const mapConfig = {
        initial: {
            lon: 1725469,
            lat: 6433398,
            zoom: 7
        },
        // WMS vrstvy pro zobrazení v panelu
        wmsOverlays: [
            {
                name: 'Příklad WMS vrstvy (hranice krajů)',
                url: 'https://ags.cuzk.cz/arcgis1/services/RUIAN/MapServer/WMSServer',
                params: { LAYERS: '3', FORMAT: 'image/png', TRANSPARENT: 'TRUE' },
                visible: true,
                zIndex: 5
            }
        ]
    };
    // --- KONEC KONFIGURACE ---

    let map: Map;
    let olLayers: Record<string, TileLayer<any>> = {};
    let showSidebar: boolean = true;

    // Stav pro přepínání map
    let currentBaseMap = 'Orto';
    let currentOrtoYear = '2023 - 2024';

    // Stav pro vyhledávání
    let zoomToPlaceDetail: any = null;

    // Stav pro měření
    let showMeasurement: boolean = false;
    let drawTypes: string = 'LineString';

    // Vrstva pro zvýraznění (pro funkci "zoom to feature")
    const highlightLayer = new VectorLayer({
        source: new VectorSource(),
        zIndex: 11
    });

    // Vrstva pro dočasné body (např. z vyhledávání)
    const temporaryZoomSource = new VectorSource();
    const temporaryZoomLayer = new VectorLayer({
        source: temporaryZoomSource,
        style: new Style({
            image: new Circle({
                radius: 8,
                fill: new Fill({ color: 'rgba(255, 0, 0, 0.5)' }),
                stroke: new Stroke({ color: 'red', width: 2 })
            })
        })
    });

    // Definice projekce S-JTSK (EPSG:5514)
    proj4.defs(
        'EPSG:5514',
        '+proj=krovak +lat_0=49.5 +lon_0=24.8333333333333 +alpha=30.2881397527778 +k=0.9999 +x_0=0 +y_0=0 +ellps=bessel +towgs84=570.8,85.7,462.8,4.998,1.587,5.261,3.56 +units=m +no_defs +type=crs'
    );
    register(proj4);
    const sJtskProjection = getProjection('EPSG:5514');

    // --- MĚŘENÍ ---
    const measurementSource = new VectorSource();
    const modify = new Modify({ source: measurementSource, style: modifyStyle });
    let draw: Draw;
    let tipPoint: any;

    const measurementLayer = new VectorLayer({
        source: measurementSource,
        zIndex: 11,
        style: (feature) => styleFunction(feature, true, null, null)
    });

    function styleFunction(feature: any, segments: boolean, drawType: any, tip: any) {
        const styles = [defStyle];
        const geometry = feature.getGeometry();
        const type = geometry.getType();
        let point, label, line;
        if (!drawType || drawType === type) {
            if (type === 'Polygon') {
                point = geometry.getInteriorPoint();
                label = formatArea(geometry);
                line = new LineString(geometry.getCoordinates()[0]);
            } else if (type === 'LineString') {
                point = new Point(geometry.getLastCoordinate());
                label = formatLength(geometry);
                line = geometry;
            }
        }
        if (segments && line) {
            let count = 0;
            line.forEachSegment((a, b) => {
                const segment = new LineString([a, b]);
                const segmentLabel = formatLength(segment);
                if (segmentStyles.length - 1 < count) segmentStyles.push(segmentStyle.clone());
                const segmentPoint = new Point(segment.getCoordinateAt(0.5));
                segmentStyles[count].setGeometry(segmentPoint);
                segmentStyles[count].getText().setText(segmentLabel);
                styles.push(segmentStyles[count]);
                count++;
            });
        }
        if (label) {
            labelStyle.setGeometry(point);
            labelStyle.getText().setText(label);
            styles.push(labelStyle);
        }
        if (tip && type === 'Point' && !modify.getOverlay().getSource().getFeatures().length) {
            tipPoint = geometry;
            tipStyle.getText().setText(tip);
            styles.push(tipStyle);
        }
        return styles;
    }

    function addInteraction() {
        const activeTip = `Klikni pro pokračování měření ${drawTypes === 'Polygon' ? 'plochy' : 'linie'}`;
        const idleTip = 'Klikni pro začátek měření';
        let tip = idleTip;
        draw = new Draw({
            source: measurementSource,
            type: drawTypes as any,
            style: (feature) => styleFunction(feature, true, drawTypes, tip)
        });
        draw.on('drawstart', () => {
            measurementSource.clear();
            modify.setActive(false);
            tip = activeTip;
        });
        draw.on('drawend', () => {
            modifyStyle.setGeometry(tipPoint);
            modify.setActive(true);
            map.once('pointermove', () => modifyStyle.setGeometry());
            tip = idleTip;
        });
        modify.setActive(true);
        map.addInteraction(draw);
    }

    // Reaktivní blok pro zapínání/vypínání měření
    $: if (map) {
        if (showMeasurement) {
            if (draw) map.removeInteraction(draw);
            addInteraction();
            showSidebar = false;
        } else {
            if (draw) map.removeInteraction(draw);
            measurementSource.clear();
            modify.setActive(false);
        }
    }

    // --- PŘEPÍNÁNÍ PODKLADOVÝCH MAP ---
    $: if (map) switchBaseMap(currentBaseMap, currentOrtoYear);

    async function switchBaseMap(type: string, year: string) {
        if (!map) return;

        let newBaseMap: TileLayer<any> | null = null;
        switch (type) {
            case 'Orto':
                switch (year) {
                    case '2023 - 2024': newBaseMap = baseMapOrto; break;
                    case '2021 - 2022': newBaseMap = ortoHisotric21To22; break;
                    case '2019 - 2020': newBaseMap = ortoHisotric19To20; break;
                    case '2017 - 2018': newBaseMap = ortoHisotric17To18; break;
                    case '2015 - 2016': newBaseMap = ortoHisotric15To16; break;
                    case '2013 - 2014': newBaseMap = ortoHisotric13To14; break;
                    case '2012 - 2013': newBaseMap = ortoHisotric12to13; break;
                    case '2009 - 2011': newBaseMap = ortoHisotric9To11; break;
                    case '2006 - 2008': newBaseMap = ortoHisotric6To8; break;
                    case '2003 - 2005': newBaseMap = ortoHisotric3To5; break;
                    case '1947 - 1958': newBaseMap = ortoHistoric1947To1958; break;
                    case '1869 - 1885': newBaseMap = ortoHistoric1869To1885; break;
                    case '1836 - 1852': newBaseMap = ortoHistoric1836To1852; break;
                    default: newBaseMap = baseMapOrto;
                }
                break;
            case 'OSM': newBaseMap = baseMapOSM; break;
            case 'ZTM': newBaseMap = baseMapCarto; break;
            case 'Katastr': newBaseMap = baseMapKatastr; break;
        }

        const allBaseLayers = [
            baseMapOrto, baseMapOSM, baseMapKatastr, baseMapCarto,
            ortoHisotric21To22, ortoHisotric19To20, ortoHisotric17To18, ortoHisotric15To16,
            ortoHisotric13To14, ortoHisotric12to13, ortoHisotric9To11, ortoHisotric6To8,
            ortoHisotric3To5, ortoHistoric1947To1958, ortoHistoric1869To1885, ortoHistoric1836To1852
        ];

        // Skryj všechny podkladové mapy
        allBaseLayers.forEach(layer => layer.setVisible(false));

        // Zobraz tu vybranou
        if (newBaseMap) {
            newBaseMap.setVisible(true);
        }
    }

    // --- ZOOMOVÁNÍ ---
    function zoomToPlace() {
        if (!zoomToPlaceDetail) return;

        let extent: number[];
        let centerCoords: number[];

        if (Array.isArray(zoomToPlaceDetail.boundingbox)) { // BBOX z Nominatim
            const bbox = zoomToPlaceDetail.boundingbox.map(Number);
            const minPoint = transform([bbox[2], bbox[0]], 'EPSG:4326', 'EPSG:5514');
            const maxPoint = transform([bbox[3], bbox[1]], 'EPSG:4326', 'EPSG:5514');
            extent = [minPoint[0], minPoint[1], maxPoint[0], maxPoint[1]];
            centerCoords = [(minPoint[0] + maxPoint[0]) / 2, (minPoint[1] + maxPoint[1]) / 2];
        } else { // Bod z databáze
            centerCoords = transform([zoomToPlaceDetail.boundingbox.lon, zoomToPlaceDetail.boundingbox.lat], 'EPSG:4326', 'EPSG:5514');
        }

        // Zobraz dočasný bod
        const pointFeature = new Feature({ geometry: new Point(centerCoords) });
        temporaryZoomSource.clear();
        temporaryZoomSource.addFeature(pointFeature);
        setTimeout(() => temporaryZoomSource.clear(), 5000);

        // Přibliž mapu
        if (extent) {
            map.getView().fit(extent, { padding: [100, 100, 100, 100], duration: 500, maxZoom: 18 });
        } else {
            map.getView().animate({ center: centerCoords, zoom: 18, duration: 500 });
        }

        // Zde můžete přidat logiku pro zvýraznění, pokud je to potřeba
        // Např. vytvořit feature a přidat ji do highlightLayer
    }

    function zoomToSelectedFeature() {
        const features = highlightLayer.getSource()?.getFeatures();
        if (features && features.length > 0) {
            const extent = features[0].getGeometry().getExtent();
            map.getView().fit(extent, { size: map.getSize(), maxZoom: 20, duration: 500 });
        }
    }

    $: if (zoomToPlaceDetail) zoomToPlace();

    // --- MODAL ---
    const modalStore = getModalStore();
    const infoModalSettings: ModalSettings = {
        type: 'alert',
        title: 'Informace o aplikaci',
        body: 'Toto je šablona mapové aplikace postavená na SvelteKit, Skeleton UI a OpenLayers. Můžete ji použít jako základ pro své projekty.'
    };

    // --- INICIALIZACE MAPY ---
    onMount(() => {
        // Vytvoření WMS vrstev z konfigurace
        mapConfig.wmsOverlays.forEach((config) => {
            olLayers[config.name] = new TileLayer({
                source: new TileWMS({ url: config.url, params: config.params }),
                visible: config.visible,
                zIndex: config.zIndex
            });
        });

        const allBaseLayers = [
            baseMapOrto, baseMapOSM, baseMapKatastr, baseMapCarto,
            ortoHisotric21To22, ortoHisotric19To20, ortoHisotric17To18, ortoHisotric15To16,
            ortoHisotric13To14, ortoHisotric12to13, ortoHisotric9To11, ortoHisotric6To8,
            ortoHisotric3To5, ortoHistoric1947To1958, ortoHistoric1869To1885, ortoHistoric1836To1852
        ];

        // Inicializace mapy
        map = new Map({
            target: 'map',
            controls: defaultControls().extend([new FullScreen()]),
            layers: [
                ...allBaseLayers,
                ...Object.values(olLayers),
                highlightLayer,
                temporaryZoomLayer,
                measurementLayer
            ],
            view: new View({
                projection: sJtskProjection,
                center: [mapConfig.initial.lon, mapConfig.initial.lat],
                zoom: mapConfig.initial.zoom,
                minZoom: 6,
                maxZoom: 23
            })
        });

        map.addInteraction(modify);
        modify.setActive(false);

        // Nastaví viditelnost na začátku
        switchBaseMap(currentBaseMap, currentOrtoYear);
    });

    function toggleWmsLayer(name: string) {
        const layer = olLayers[name];
        if (layer) {
            layer.setVisible(!layer.getVisible());
        }
    }
</script>

<div id="map" class="map" />

<!-- UI prvky -->
{#if map}
    <!-- Vyhledávání -->
    <SearchPlace bind:zoomToPlaceDetail />

    <!-- Postranní panel -->
    {#if showSidebar}
        <div
            transition:fly={{ x: 400, opacity: 1 }}
            class="absolute right-2 top-16 sm:top-20 z-10 flex h-auto max-h-[80vh] w-64 flex-col rounded-xl bg-white align-top shadow-2xl sm:w-80"
        >
            <div class="overflow-y-auto p-3">
                <h3 class="h3 mb-4">Vrstvy</h3>
                <Accordion>
                    {#each mapConfig.wmsOverlays as layerConfig}
                        <AccordionItem padding="py-1 px-3 mb-2">
                            <svelte:fragment slot="lead">
                                <input
                                    class="checkbox"
                                    type="checkbox"
                                    checked={layerConfig.visible}
                                    on:change={() => toggleWmsLayer(layerConfig.name)}
                                />
                            </svelte:fragment>
                            <svelte:fragment slot="summary">
                                <span class="text-sm">{layerConfig.name}</span>
                            </svelte:fragment>
                            <svelte:fragment slot="content">
                                <p class="text-xs p-2">Zde mohou být další informace o vrstvě nebo legenda.</p>
                            </svelte:fragment>
                        </AccordionItem>
                    {/each}
                </Accordion>
            </div>
        </div>
    {/if}

    <!-- Tlačítko pro skrytí/zobrazení panelu -->
    <div
        class="fixed top-1/2 z-20 -translate-y-1/2 transform transition-all duration-300 {showSidebar
            ? 'right-[264px] sm:right-[328px]'
            : 'right-0'}"
    >
        <button
            type="button"
            class="btn rounded-l-md rounded-r-none bg-surface-100 px-0 py-3 shadow-2xl"
            on:click={() => (showSidebar = !showSidebar)}
        >
            <Icon
                icon={showSidebar ? 'iconamoon:arrow-right-2' : 'iconamoon:arrow-left-2'}
                width="28"
                height="28"
            />
        </button>
    </div>

    <!-- Nástroje vlevo dole -->
    <div class="absolute bottom-5 left-2 z-10 flex flex-col gap-2">
        <!-- Přepínač podkladových map -->
        <div class="flex items-end gap-1">
            <SwitchBaseMap bind:currentBaseMap />
            {#if currentBaseMap === 'Orto'}
                <div transition:slide|local>
                    <SwitchCurrentOrtoYear bind:currentOrtoYear />
                </div>
            {/if}
        </div>

        <!-- Měření -->
        <Measurment bind:drawTypes bind:showMeasurement />

        <!-- Zoom na vybraný prvek -->
        {#if highlightLayer.getSource()?.getFeatures().length > 0}
            <button
                type="button"
                class="btn-icon variant-filled-surface rounded-full shadow-md"
                on:click={zoomToSelectedFeature}
                title="Přiblížit na vybraný prvek"
            >
                <Icon icon="material-symbols:zoom-in" width="22" height="22" />
            </button>
        {/if}
    </div>

    <!-- Info panel -->
    <div class="absolute left-2 top-24 z-10">
        <button
            type="button"
            class="btn-icon variant-filled-surface rounded-full shadow-md"
            on:click={() => modalStore.trigger(infoModalSettings)}
            use:popup={{ event: 'hover', target: 'infobase-popup', placement: 'right' }}
        >
            <Icon icon="mdi:help" width="24" height="24" />
        </button>
        <div class="card z-10 p-2 text-center shadow-sm" data-popup="infobase-popup">
            <span class="text-xs">Informace o aplikaci</span>
        </div>
    </div>
{/if}

<style>
    .map {
        width: 100%;
        height: 100vh;
        overflow: hidden;
    }
    :global(.ol-control button) {
        background-color: rgba(255, 255, 255, 0.8);
        backdrop-filter: blur(4px);
    }
</style>
