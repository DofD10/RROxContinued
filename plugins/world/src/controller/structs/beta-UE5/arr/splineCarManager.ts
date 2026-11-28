import { Property, Struct, StructInfo } from "@rrox/api";
import { AActor } from "../Engine/Actor";
import { Aframecar } from "./framecar";

/**
 * Game update: the cars are no longer listed in ARRGameStateBase.FrameCarArray.
 * They are registered with the SplineCarManager instead.
 */
@Struct( "Class arr.SplineCarManager" )
export class AsplineCarManager extends AActor {

    constructor( struct: StructInfo<AsplineCarManager> ) {
        super( struct );
        struct.apply( this );
    }

    /**
     * An array containing:
     * Object property
     */
    @Property.Array( "RegisteredFramecars", [ () => Aframecar ] )
    public RegisteredFramecars: Array<Aframecar>;

}
