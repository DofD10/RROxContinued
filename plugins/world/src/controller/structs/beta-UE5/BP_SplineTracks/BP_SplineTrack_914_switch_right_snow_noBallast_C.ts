import { Struct, StructInfo } from "@rrox/api";
import { SplineTrackType } from "../../../../shared";
import { ASplineTrack } from "../arr/SplineTrack";

@Struct( "BlueprintGeneratedClass BP_SplineTrack_914_switch_right_snow_noBallast.BP_SplineTrack_914_switch_right_snow_noBallast_C" )
export class ABP_SplineTrack_914_switch_right_snow_noBallast_C extends ASplineTrack {

    constructor( struct: StructInfo<ABP_SplineTrack_914_switch_right_snow_noBallast_C> ) {
        super( struct );
        struct.apply( this );
    }

    public readonly type = SplineTrackType.SWITCH_3FT_RIGHT;

}