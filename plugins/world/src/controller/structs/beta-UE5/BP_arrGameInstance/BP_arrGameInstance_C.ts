import { Struct, StructInfo } from "@rrox/api";
import { AarrGameInstance } from "../arr/arrGameInstance";

@Struct( "BlueprintGeneratedClass BP_arrGameInstance.BP_arrGameInstance_C" )
export class ABP_arrGameInstance_C extends AarrGameInstance {

    constructor( struct: StructInfo<ABP_arrGameInstance_C> ) {
        super( struct );
        struct.apply( this );
    }

}
