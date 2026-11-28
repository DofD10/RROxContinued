import { ILocation } from "@rrox-plugins/world/shared";
import L from "leaflet";

const GameOptions = {
    minX: -200000,
    maxX: 200000,
    minY: -200000,
    maxY: 200000,
}

const scale = 111300;
const MapOptions = {
    scale,
    bounds: L.latLngBounds( L.latLng( GameOptions.minY / scale, GameOptions.minX / scale ), L.latLng( GameOptions.maxY / scale, GameOptions.maxX / scale ) ),
    center: L.latLng( 0, 0 ),
    initialZoom: 12,
    minZoom: 0,
    maxZoom: 18,
};

const Utils = {
    // Game update: the in-game map has +X to the right and +Y downwards, which is the original RROx orientation rotated by 180 degrees.
    scalePoint   : ( x: number, y: number ): [ Y: number, X: number ] => [ -1 * y / scale, x / scale ],
    scaleLocation: ( location: ILocation ): [ Y: number, X: number ] => [ -1 * location.Y / scale, location.X / scale ],
    addLocations: ( a: [ number, number ], b: [ number, number ] ): [ number, number ] => [ a[0] + b[0], a[1] + b[1] ],
    scaleNumber  : ( num: number ) => num / scale,

    revertScalePoint: ( lat: number, lng: number ): [ number, number ] => [ lng * scale, -1 * lat * scale ],

    rotate: ( cx: number, cy: number, x: number, y: number, angle: number ): [ number, number ] => {
        let radians = ( Math.PI / 180 ) * -angle,
            cos = Math.cos( radians ),
            sin = Math.sin( radians ),
            nx = ( cos * ( x - cx ) ) + ( sin * ( y - cy ) ) + cx,
            ny = ( cos * ( y - cy ) ) - ( sin * ( x - cx ) ) + cy;
        return [ nx, ny ];
    },
};

// Half of the map width in game units. 16 km² maps are 4 km wide, 36 km² maps are 6 km wide (1 unit = 1 cm).
const MapHalfSizes: { [ mapName: string ]: number } = {
    LakeValley: 200000,
    PineValley: 200000,
    AuroraFalls: 300000,
    MesaPlains: 300000,
};

const mapConfigCache: { [ half: number ]: typeof MapConfig } = {};

/** Gives the configuration (size of the map) for the map that is played. The result is cached, so the bounds object stays the same. */
export function getMapConfig( mapName?: string ): typeof MapConfig {
    const half = MapHalfSizes[ mapName ?? '' ] ?? 200000;
    if ( half === GameOptions.maxX )
        return MapConfig;

    if ( !mapConfigCache[ half ] ) {
        const game = { minX: -half, maxX: half, minY: -half, maxY: half };
        mapConfigCache[ half ] = {
            game,
            map: {
                ...MapOptions,
                bounds: L.latLngBounds( L.latLng( game.minY / scale, game.minX / scale ), L.latLng( game.maxY / scale, game.maxX / scale ) ),
            },
            utils: Utils,
        };
    }

    return mapConfigCache[ half ];
}

export const MapConfig = {
    game: GameOptions,
    map: MapOptions,
    utils: Utils,
}