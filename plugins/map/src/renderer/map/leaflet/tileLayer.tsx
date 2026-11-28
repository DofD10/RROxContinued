import L, { TileLayerOptions } from 'leaflet';
import { LayerProps, withPane, createTileLayerComponent, updateGridLayer } from '@react-leaflet/core';

const TileLayerClass: (new ( url: string, options: TileLayerOptions ) => any) & typeof L.Class = L.TileLayer.extend( {
    // Overriden to add a custom callback function to the options to get the tile url
    getTileUrl: function( coords: { x: number, y: number } ) {
        var data = {
			x: coords.x,
			y: coords.y,
			z: this._getZoomForUrl()
		};
        
		if (this._map && !this._map.options.crs.infinite) {
			var invertedY = this._globalTileRange.max.y - coords.y;
			if (this.options.tms) {
				data['y'] = invertedY;
			}
            //@ts-expect-error
			data['-y'] = invertedY;
		}

		return this.options.getTileUrl( data );
    },

    // Overridden to optionally draw every tile rotated by 180 degrees (the old background tiles use the old map orientation).
    createTile: function( coords: any, done: ( error: any, tile: HTMLElement ) => void ) {
        if ( !this.options.rotate180 )
            return ( L.TileLayer.prototype as any ).createTile.call( this, coords, done );

        const tile = document.createElement( 'canvas' );
        const size = this.getTileSize();
        tile.width = size.x;
        tile.height = size.y;

        const url = this.getTileUrl( coords );
        if ( !url ) {
            setTimeout( () => done( new Error( 'No tile' ), tile ), 0 );
            return tile;
        }

        const img = new Image();
        img.onload = () => {
            tile.width = img.naturalWidth || size.x;
            tile.height = img.naturalHeight || size.y;
            const ctx = tile.getContext( '2d' )!;
            ctx.translate( tile.width, tile.height );
            ctx.rotate( Math.PI );
            ctx.drawImage( img, 0, 0 );
            done( undefined as any, tile );
        };
        img.onerror = ( e ) => done( e, tile );
        img.src = url;

        return tile;
    },
} );

export interface TileLayerProps extends TileLayerOptions, LayerProps {
    getTileUrl: ( data: { x: number, y: number, z: number } ) => string;
    /** Draw the tiles rotated by 180 degrees. */
    rotate180?: boolean;
}

export const TileLayer = createTileLayerComponent<
    L.TileLayer,
    TileLayerProps
>( function createTileLayer( options, context ) {
    return {
        instance: new TileLayerClass( 'placeholder', withPane( options, context ) ),
        context,
    }
}, updateGridLayer )