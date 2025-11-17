import { getArea, getLength } from "ol/sphere";
import CircleStyle from "ol/style/Circle";
import Fill from "ol/style/Fill";
import RegularShape from "ol/style/RegularShape";
import Stroke from "ol/style/Stroke";
import Style from "ol/style/Style";
import Text from 'ol/style/Text';

const defColor = 'rgba(255, 0, 0,';

export const defStyle = new Style({
    fill: new Fill({
        color: defColor + '0.2)',
    }),
    stroke: new Stroke({
        color: defColor + '1)',
        lineDash: [10, 10],
        width: 3,
    }),
    image: new CircleStyle({
        radius: 5,
        stroke: new Stroke({
        color: defColor + '1)',
        }),
        fill: new Fill({
        color: defColor + '0.4)',
        }),
    }),
});

export const labelStyle = new Style({
    text: new Text({
        font: '14px Calibri,sans-serif',
        fill: new Fill({
        color: 'rgba(255, 255, 255, 1)',
        }),
        backgroundFill: new Fill({
        color: defColor + '0.7)',
        }),
        padding: [3, 3, 3, 3],
        textBaseline: 'bottom',
        offsetY: -15,
    }),
    image: new RegularShape({
        radius: 8,
        points: 3,
        angle: Math.PI,
        displacement: [0, 10],
        fill: new Fill({
        color: defColor + '0.7)'
        }),
    }),
});

export const tipStyle = new Style({
    text: new Text({
        font: '12px Calibri,sans-serif',
        fill: new Fill({
        color: 'rgba(255, 255, 255, 1)',
        }),
        backgroundFill: new Fill({
        color: defColor + '0.4)',
        }),
        padding: [2, 2, 2, 2],
        textAlign: 'left',
        offsetX: 15,
    }),
});

export const modifyStyle = new Style({
    image: new CircleStyle({
        radius: 5,
        stroke: new Stroke({
        color: defColor + '0.7)',
        }),
        fill: new Fill({
        color: defColor + '0.4)',
        }),
    }),
    text: new Text({
        text: 'Uchop pro upravení měření',
        font: '12px Calibri,sans-serif',
        fill: new Fill({
        color: 'rgba(255, 255, 255, 1)',
        }),
        backgroundFill: new Fill({
        color: defColor + '0.7)',
        }),
        padding: [2, 2, 2, 2],
        textAlign: 'left',
        offsetX: 15,
    }),
});

export const segmentStyle = new Style({
    text: new Text({
        font: '12px Calibri,sans-serif',
        fill: new Fill({
        color: 'rgba(255, 255, 255, 1)',
        }),
        backgroundFill: new Fill({
        color: defColor + '0.4)',
        }),
        padding: [2, 2, 2, 2],
        textBaseline: 'bottom',
        offsetY: -12,
    }),
    image: new RegularShape({
        radius: 6,
        points: 3,
        angle: Math.PI,
        displacement: [0, 8],
        fill: new Fill({
        color: defColor + '0.4)',
        }),
    }),
});

export const formatLength = function (line: any) {
		const length = getLength(line);
		let output;
		if (length > 100) {
			output = Math.round((length / 1000) * 100) / 100 + ' km';
		} else {
			output = Math.round(length * 100) / 100 + ' m';
		}
		return output;
	};

export const formatArea = function (polygon: any) {
    const area = getArea(polygon);
    let output;
    if (area > 10000) {
        output = (area / 1000000).toFixed(3) + ' km²';
    } else {
        output = area.toFixed(2) + ' m²';
    }
    return output;
};

