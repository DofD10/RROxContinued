import { Property, Struct, StructInfo } from "@rrox/api";
import { UObject } from "../CoreUObject/Object";

/**
 * The game instance knows which map (level) is currently played.
 * Added by us, not part of the original RROx.
 */
@Struct( "Class arr.ARRGameInstance" )
export class AarrGameInstance extends UObject {

    constructor( struct: StructInfo<AarrGameInstance> ) {
        super( struct );
        struct.apply( this );
    }

    @Property.Str( "GameLevel" )
    public GameLevel: string;

}
