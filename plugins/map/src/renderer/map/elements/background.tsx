import React, { useContext, useEffect, useRef } from 'react';
import { ImageOverlay } from 'react-leaflet';
import { TileLayer, Image } from '../leaflet';
import { MapContext } from '../context';
import { MapMode } from '../types';

const Backgrounds: { [ key: number ]: string } = {
    1: require( '../../images/bg1.jpg' ),
    2: require( '../../images/bg2.jpg' ),
    3: require( '../../images/bg3.jpg' ),
    4: require( '../../images/bg4.jpg' ),
    5: require( '../../images/bg5.jpg' ),
    6: require( '../../images/bg6preview.jpg' ),
    8: require( '../../images/bg8.jpg' ),
    9: require( '../../images/bg9.jpg' ),
    10: require( '../../images/bg10.jpg' ),
    11: require( '../../images/bg6preview.jpg' ),
};

// Pictures of the maps taken from the game (one picture per map, the file name contains the lowercase map name).
const MapImages: { [ mapName: string ]: string } = {};
const mapImagesContext = require.context( '../../images/maps', false, /map_[a-z]+\.jpg$/ );
mapImagesContext.keys().forEach( ( filename ) => {
    const match = filename.match( /map_([a-z]+)\.jpg$/ );
    if ( match )
        MapImages[ match[ 1 ] ] = mapImagesContext( filename );
} );

const Background6: { [ file: string ]: string } = {};
const bg6context = require.context( '../../images/bg6?file', true, /\.(webp)$/ )
bg6context.keys().forEach( ( filename ) => Background6[ filename ] = bg6context( filename ) );

const Background11: { [ file: string ]: string } = {};
const bg11context = require.context( '../../images/bg11?file', true, /\.(png)$/ )
bg11context.keys().forEach( ( filename ) => Background11[ filename ] = bg11context( filename ) );

// Game update: the map is shown rotated by 180 degrees compared to the original RROx.
// The old backgrounds are still in the old orientation, so the tile positions are mirrored and each tile is rotated by 180 degrees.
function rotatedTileKey( x: number, y: number, z: number, extension: string ) {
    const last = Math.pow( 2, z ) - 1;
    return `./${z}/${last - x}/${last - y}.${extension}`;
}

export function Background() {
    const { config, preferences, mode, mapName } = useContext( MapContext )!;

    // Background 13: the picture of the map that is played right now.
    if ( preferences.map.background === 13 ) {
        const url = MapImages[ ( mapName ?? '' ).toLowerCase() ];
        if ( !url )
            return null;

        return <ImageOverlay
            url={url}
            bounds={config.map.bounds}
            key={url}
            opacity={mode === MapMode.MINIMAP && preferences.minimap.transparent ? 0 : 1}
        />;
    }

    if ( preferences.map.background === 6 || preferences.map.background === 7 )
        return <TileLayer
            getTileUrl={( { x, y, z } ) => Background6[ rotatedTileKey( x, y, z, 'webp' ) ]}
            rotate180={true}
            minNativeZoom={8}
            maxNativeZoom={12}
            maxZoom={undefined}
            minZoom={undefined}
            opacity={mode === MapMode.MINIMAP && preferences.minimap.transparent ? 0 : 1}
            bounds={config.map.bounds}
            key={preferences.map.background}
            className={preferences.map.background === 7 ? 'background-dark' : undefined}
        />;

    if ( preferences.map.background === 11 || preferences.map.background === 12 )
        return <TileLayer
            getTileUrl={( { x, y, z } ) => Background11[ rotatedTileKey( x, y, z, 'png' ) ]}
            rotate180={true}
            minNativeZoom={8}
            maxNativeZoom={12}
            maxZoom={undefined}
            minZoom={undefined}
            opacity={mode === MapMode.MINIMAP && preferences.minimap.transparent ? 0 : 1}
            bounds={config.map.bounds}
            key={preferences.map.background}
            className={preferences.map.background === 12 ? 'background-dark' : undefined}
        />;

    // The picture is placed with swapped corners, which rotates it by 180 degrees.
    return <Image
        url={Backgrounds[ preferences.map.background ]}
        topLeft={config.map.bounds.getSouthEast()}
        topRight={config.map.bounds.getSouthWest()}
        bottomLeft={config.map.bounds.getNorthEast()}
        opacity={mode === MapMode.MINIMAP && preferences.minimap.transparent ? 0 : 1}
    />;
}