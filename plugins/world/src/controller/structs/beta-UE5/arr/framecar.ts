import { NameRef, Property, Struct, StructInfo } from "@rrox/api";
import { AActor } from "../Engine/Actor";
import { Aairbrake } from "./airbrake";
import { Ajohnsonbar } from "./johnsonbar";
import { Aregulator } from "./regulator";
import { Awhistle } from "./whistle";
import { Ahandvalve } from "./handvalve";
import { Aboiler } from "./boiler";
import { Acompressor } from "./compressor";
import { Atender } from "./tender";
import { AFreight } from "./freight";
import { Acoupler } from "./coupler";

@Struct( "Class arr.Framecar" )
// Game update: a frame car is now a plain Actor (it used to be a Character).
export class Aframecar extends AActor {

    constructor( struct: StructInfo<Aframecar> ) {
        super( struct );
        struct.apply( this );
    }
    
    /**
     * A string property that cannot be changed.
     * This property points to a constant string defined in the game.
     */
    @Property.Name( "FrameType" )
    public FrameType: NameRef;
    
    /**
     * A string property.
     */
    @Property.Text( "FrameNumber" )
    public FrameNumber: string;
    
    /**
     * A string property.
     */
    @Property.Text( "FrameName" )
    public framename: string;
    
    /**
     * Current speed in meters per second.
     * (Game update: was "CurrentSpeedCms", now "VelocityMetersPerSecond")
     */
    @Property.Float( "VelocityMetersPerSecond" )
    public currentspeedms: float;
    
    /**
     * A `int32` number property (range `-2147483648` to `+2147483647`).
     * 
     * @min `-2147483648`
     * @max `+2147483647`
     */
    @Property.Int( "maxspeedms" )
    public maxspeedms: int32;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "MyRegulator", () => Aregulator )
    public MyRegulator: Aregulator;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "MyReverser", () => Ajohnsonbar )
    public MyReverser: Ajohnsonbar;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "MyBrake", () => Aairbrake )
    public MyBrake: Aairbrake;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "Mywhistle", () => Awhistle )
    public Mywhistle: Awhistle;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "Myhandvalvegenerator", () => Ahandvalve )
    public Myhandvalvegenerator: Ahandvalve;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "Myhandvalvecompressor", () => Ahandvalve )
    public Myhandvalvecompressor: Ahandvalve;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "MyBoiler", () => Aboiler )
    public MyBoiler: Aboiler;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "Mycompressor", () => Acompressor )
    public Mycompressor: Acompressor;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "MyTender", () => Atender )
    public MyTender: Atender;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "FreightChild", () => AFreight )
    public MyFreight: AFreight;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "MyCouplerFront", () => Acoupler )
    public MyCouplerFront: Acoupler;
    
    /**
     * An object property containing information of a subobject.
     */
    @Property.Object( "MyCouplerRear", () => Acoupler )
    public MyCouplerRear: Acoupler;

    /**
     * Game update: coupling state now lives on the car itself.
     * The car that is coupled to the front coupler (empty when not coupled).
     */
    @Property.Object( "CoupledCarFront", () => Aframecar )
    public CoupledCarFront: Aframecar;

    /**
     * The car that is coupled to the rear coupler (empty when not coupled).
     */
    @Property.Object( "CoupledCarRear", () => Aframecar )
    public CoupledCarRear: Aframecar;

    /**
     * @param Vehicle Object property
     * @param Value Float number property
     * @flags Net, Native, Event, Public, NetServer, BlueprintCallable
     */
    @Property.Function( "Function arr.framecar.ServerSetWhistle", [ [ () => Aframecar ], [] ] )
    public ServerSetWhistle: ( Vehicle: Aframecar, Value: float ) => Promise<void>;

    /**
     * Game update (UE5): the controls are now set directly on the frame car
     * (replaces the old SCharacter.ServerSetRaycast* functions).
     */
    @Property.Function( "Function arr.Framecar.ControlsSetRegulatorValue", [ [] ] )
    public ControlsSetRegulatorValue: ( Value: float ) => Promise<void>;

    @Property.Function( "Function arr.Framecar.ControlsSetBrakeValue", [ [] ] )
    public ControlsSetBrakeValue: ( Value: float ) => Promise<void>;

    @Property.Function( "Function arr.Framecar.ControlsSetReverserValue", [ [] ] )
    public ControlsSetReverserValue: ( Value: float ) => Promise<void>;

    @Property.Function( "Function arr.Framecar.ControlsSetWhistleValue", [ [] ] )
    public ControlsSetWhistleValue: ( Value: float ) => Promise<void>;

    @Property.Function( "Function arr.Framecar.ControlsSetGeneratorValue", [ [] ] )
    public ControlsSetGeneratorValue: ( Value: float ) => Promise<void>;

    @Property.Function( "Function arr.Framecar.ControlsSetCompressorValue", [ [] ] )
    public ControlsSetCompressorValue: ( Value: float ) => Promise<void>;

    /**
     * Game update (UE5): applies the value that was set with ControlsSet*Value.
     */
    @Property.Function( "Function arr.Framecar.ApplyControlsRegulator", [] )
    public ApplyControlsRegulator: () => Promise<void>;

    @Property.Function( "Function arr.Framecar.ApplyControlBrake", [] )
    public ApplyControlBrake: () => Promise<void>;

    @Property.Function( "Function arr.Framecar.ApplyControlReverser", [] )
    public ApplyControlReverser: () => Promise<void>;

    @Property.Function( "Function arr.Framecar.ApplyControlGenerator", [] )
    public ApplyControlGenerator: () => Promise<void>;

    @Property.Function( "Function arr.Framecar.ApplyControlCompressor", [] )
    public ApplyControlCompressor: () => Promise<void>;



}