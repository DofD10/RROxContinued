import { Property, Struct, StructInfo } from "@rrox/api";
import { AActor } from "../Engine/Actor";

@Struct( "Class arr.Coupler" )
export class Acoupler extends AActor {

    constructor( struct: StructInfo<Acoupler> ) {
        super( struct );
        struct.apply( this );
    }

    // Game update: coupling state moved to the car (see Aframecar.CoupledCarFront / CoupledCarRear).
}
