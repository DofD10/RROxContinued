import React, { useEffect, useMemo } from "react";
import { Form, Collapse, Button } from "antd";
import { ReloadOutlined } from '@ant-design/icons';
import Handcar from '../images/cars/handcar.png';
import Porter from '../images/cars/porter_040.png';
import Porter2 from '../images/cars/porter_042.png';
import Eureka from '../images/cars/eureka.png';
import Climax from '../images/cars/climax.png';
import Heisler from '../images/cars/heisler.png';
import Class70 from '../images/cars/class70.png';
import Cooke260 from '../images/cars/cooke260.png';
import FlatcarLogs from '../images/cars/flatcar_logs.png';
import FlatcarCordwood from '../images/cars/flatcar_cordwood.png';
import FlatcarStakes from '../images/cars/flatcar_stakes.png';
import Hopper from '../images/cars/flatcar_hopper.png';
import Tanker from '../images/cars/flatcar_tanker.png';
import Boxcar from '../images/cars/boxcar.png';
import SkeletonCar from '../images/cars/skeleton_log_car.png';
import HopperBB from '../images/cars/ebt_hopper.png';
import TankerNCO from '../images/cars/coffin_tanker.png';
import Stockcar from '../images/cars/stock_car.png';
import Caboose from '../images/cars/caboose.png';
import Waycar from '../images/cars/waycar.png';
import Montezuma from '../images/cars/montezuma.png';
import Glenbrook from '../images/cars/glenbrook.png';
import Shay from '../images/cars/shay.png';
import BALDWIN622D from '../images/cars/baldwin622D.png';
import Mosca from '../images/cars/mosca.png';
import Cooke280 from '../images/cars/cooke280.png';
import Plow from '../images/cars/plow.png';
import RubyBasin from '../images/cars/ruby_basin.png';
import MasonBogie from '../images/cars/mason_bogie.png';
import Cooke260Coal from '../images/cars/cooke260_coal.png';
import Etwnc280 from '../images/cars/etwnc280.png';
import Plantationcar_Flatcar from '../images/cars/plantationcar_flatcar.png';
import Plantationcar_Flatcar_Logs from '../images/cars/plantationcar_flatcar_logs.png';
import Plantationcar_Flatcar_Stakes from '../images/cars/plantationcar_flatcar_stakes.png';
import Plantationcar_Flatcar_Stakes_Bulkhead from '../images/cars/plantationcar_flatcar_stakes_bulkhead.png';
import Plantationcar_Hopper_Small from '../images/cars/plantationcar_hopper_small.png';
import Plantationcar_Hopper_Medium from '../images/cars/plantationcar_hopper_medium.png';
import Plantationcar_Hopper_Large from '../images/cars/plantationcar_hopper_large.png';
import Plantationcar_Tanker from '../images/cars/plantationcar_tanker.png';
import Plantationcar_Boxcar from '../images/cars/plantationcar_boxcar.png';
import COACH_DSPRR_1 from '../images/cars/DSPP_coach.png';
import Lima280 from '../images/cars/lima280.png';
import Ferries242 from '../images/cars/FC242.png';
import VentilatedBoxcar from '../images/cars/CCventbox.png';
import Watercar from '../images/cars/CPRwatertank.png';
import OahuWaterCar from '../images/cars/oahu_watertank.png';
import Class125 from '../images/carsIcon/class125.png';
import Uintah062ST from '../images/carsIcon/uintah_062st.png';
import Bellsgap from '../images/carsIcon/bellsgap.png';
import Class47 from '../images/carsIcon/class47.png';
import Femv480 from '../images/carsIcon/femv480.png';
import RgsRotary from '../images/carsIcon/rgs_rotary.png';
import Uintah2662t from '../images/carsIcon/uintah_2662t.png';
import DrgClass2Caboose from '../images/carsIcon/drg_class2_caboose.png';
import DsppBaggage from '../images/carsIcon/dspp_baggage.png';
import Sidedumpcar from '../images/carsIcon/sidedumpcar.png';
import DrgwGondola33ft from '../images/carsIcon/drgw_gondola_33ft.png';


import { MapPreferences } from "../../shared";
import { useSettings } from "@rrox/api";
import { FrameCarType, SplineType } from "@rrox-plugins/world/shared";
import './style.less';

export function ColorSettings() {
    const [ preferences, store ] = useSettings( MapPreferences );
    const [ form ] = Form.useForm();

    useEffect( () => {
        form.setFieldsValue( preferences );
    }, [ preferences ] );

    const throttleOnValuesChange = useMemo( () => {
        let values = {};
        let timeout: NodeJS.Timeout | null = null;

        return ( changedValues: any, callback: ( changedValues: any ) => void ) => {
            values = { ...values, ...changedValues };

            if ( timeout != null )
                clearTimeout( timeout );

            timeout = setTimeout( () => {
                callback( values );
                clearTimeout( timeout! );
                timeout = null;
                values = {};
            }, 500 );
        };
    }, [] );

    return <Form
        name="settings"
        layout="vertical"
        form={form}
        labelCol={{ span: 8, offset: 3 }}
        wrapperCol={{ span: 16, offset: 3 }}
        onValuesChange={( changed ) => throttleOnValuesChange( changed, ( values ) => store.setAll( values ) )}
        autoComplete="off"
    >
        <Collapse style={{ margin: '0 50px' }}>
            <Collapse.Panel header='Locomotive Colors' key={'locomotive'}>
                <table className='colorTable'>
                    <thead>
                        <tr>
                            <th>Locomotive</th>
                            <th>Locomotive Color</th>
                            <th>Tender Color</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><img src={Handcar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.HANDCAR ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.HANDCAR}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Porter} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PORTER ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PORTER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Porter2} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PORTER2 ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PORTER2}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={MasonBogie} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.TENMILE ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.TENMILE}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={BALDWIN622D} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.BALDWIN622D ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.BALDWIN622D}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Montezuma} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.MONTEZUMA ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.MONTEZUMA_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.MONTEZUMA}`, `colors.${FrameCarType.MONTEZUMA_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Eureka} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.EUREKA ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.EUREKA_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.EUREKA}`, `colors.${FrameCarType.EUREKA_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Glenbrook} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.GLENBROOK ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.GLENBROOK_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.GLENBROOK}`, `colors.${FrameCarType.GLENBROOK_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Climax} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.CLIMAX ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.CLIMAX}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Heisler} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.HEISLER ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.HEISLER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={RubyBasin} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.RUBYBASIN ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.RUBYBASIN}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Shay} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.SHAY ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.SHAY}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Mosca} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.MOSCA ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.MOSCA_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.MOSCA}`, `colors.${FrameCarType.MOSCA_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Cooke260} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.COOKE260 ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.COOKE260_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.COOKE260}`, `colors.${FrameCarType.COOKE260_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Cooke260Coal} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.COOKE260COAL ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.COOKE260COAL_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.COOKE260COAL}`, `colors.${FrameCarType.COOKE260COAL_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Cooke280} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.COOKE280 ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.COOKE280_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.COOKE280}`, `colors.${FrameCarType.COOKE280_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Class70} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.CLASS70 ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.CLASS70_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.CLASS70}`, `colors.${FrameCarType.CLASS70_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Etwnc280} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.TWEETSIE280 ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.TWEETSIE280_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.TWEETSIE280}`, `colors.${FrameCarType.TWEETSIE280_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Lima280} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.LIMA280 ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.LIMA280_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.LIMA280}`, `colors.${FrameCarType.LIMA280_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Ferries242} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FERRIES_242_T ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.FERRIES_242_T}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Class125} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.CLASS125 ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.CLASS125_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.CLASS125}`, `colors.${FrameCarType.CLASS125_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Uintah062ST} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.UINTAH_062ST ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.UINTAH_062ST}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Bellsgap} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.BELLSGAP ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.BELLSGAP_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.BELLSGAP}`, `colors.${FrameCarType.BELLSGAP_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Class47} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.CLASS47 ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.CLASS47_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.CLASS47}`, `colors.${FrameCarType.CLASS47_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Femv480} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FEMV480 ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FEMV480_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.FEMV480}`, `colors.${FrameCarType.FEMV480_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={RgsRotary} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.RGS_ROTARY ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.RGS_ROTARY_TENDER ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.RGS_ROTARY}`, `colors.${FrameCarType.RGS_ROTARY_TENDER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Uintah2662t} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.UINTAH_2662T ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.UINTAH_2662T}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                    </tbody>
                </table>
            </Collapse.Panel>
            <Collapse.Panel header='Cart Colors' key={'cart'}>
                <table className='colorTable'>
                    <thead>
                        <tr>
                            <th>Cart</th>
                            <th>Unloaded</th>
                            <th>Partially Loaded</th>
                            <th>Fully Loaded</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><img src={Plantationcar_Flatcar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLANTATIONCAR_FLATCAR}.unloaded`, `colors.${FrameCarType.PLANTATIONCAR_FLATCAR}.partiallyloaded`, `colors.${FrameCarType.PLANTATIONCAR_FLATCAR}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>

                        <tr>
                            <td><img src={Plantationcar_Flatcar_Logs} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR_LOGS, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR_LOGS, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR_LOGS, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLANTATIONCAR_FLATCAR_LOGS}.unloaded`, `colors.${FrameCarType.PLANTATIONCAR_FLATCAR_LOGS}.partiallyloaded`, `colors.${FrameCarType.PLANTATIONCAR_FLATCAR_LOGS}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Plantationcar_Flatcar_Stakes} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR_STAKES, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR_STAKES, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR_STAKES, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLANTATIONCAR_FLATCAR_STAKES}.unloaded`, `colors.${FrameCarType.PLANTATIONCAR_FLATCAR_STAKES}.partiallyloaded`, `colors.${FrameCarType.PLANTATIONCAR_FLATCAR_STAKES}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Plantationcar_Flatcar_Stakes_Bulkhead} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR_STAKES_BULKHEAD, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR_STAKES_BULKHEAD, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_FLATCAR_STAKES_BULKHEAD, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLANTATIONCAR_FLATCAR_STAKES_BULKHEAD}.unloaded`, `colors.${FrameCarType.PLANTATIONCAR_FLATCAR_STAKES_BULKHEAD}.partiallyloaded`, `colors.${FrameCarType.PLANTATIONCAR_FLATCAR_STAKES_BULKHEAD}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Plantationcar_Hopper_Small} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_HOPPER_SMALL, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_HOPPER_SMALL, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_HOPPER_SMALL, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLANTATIONCAR_HOPPER_SMALL}.unloaded`, `colors.${FrameCarType.PLANTATIONCAR_HOPPER_SMALL}.partiallyloaded`, `colors.${FrameCarType.PLANTATIONCAR_HOPPER_SMALL}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Plantationcar_Hopper_Medium} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_HOPPER_MEDIUM, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_HOPPER_MEDIUM, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_HOPPER_MEDIUM, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLANTATIONCAR_HOPPER_MEDIUM}.unloaded`, `colors.${FrameCarType.PLANTATIONCAR_HOPPER_MEDIUM}.partiallyloaded`, `colors.${FrameCarType.PLANTATIONCAR_HOPPER_MEDIUM}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Plantationcar_Hopper_Large} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_HOPPER_LARGE, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_HOPPER_LARGE, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_HOPPER_LARGE, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLANTATIONCAR_HOPPER_LARGE}.unloaded`, `colors.${FrameCarType.PLANTATIONCAR_HOPPER_LARGE}.partiallyloaded`, `colors.${FrameCarType.PLANTATIONCAR_HOPPER_LARGE}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Plantationcar_Tanker} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_TANKER, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_TANKER, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_TANKER, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLANTATIONCAR_TANKER}.unloaded`, `colors.${FrameCarType.PLANTATIONCAR_TANKER}.partiallyloaded`, `colors.${FrameCarType.PLANTATIONCAR_TANKER}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Plantationcar_Boxcar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_BOXCAR, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_BOXCAR, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLANTATIONCAR_BOXCAR, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLANTATIONCAR_BOXCAR}.unloaded`, `colors.${FrameCarType.PLANTATIONCAR_BOXCAR}.partiallyloaded`, `colors.${FrameCarType.PLANTATIONCAR_BOXCAR}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={SkeletonCar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.SKELETONCAR, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.SKELETONCAR, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.SKELETONCAR, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.SKELETONCAR}.unloaded`, `colors.${FrameCarType.SKELETONCAR}.partiallyloaded`, `colors.${FrameCarType.SKELETONCAR}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={FlatcarLogs} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FLATCAR_LOGS, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FLATCAR_LOGS, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FLATCAR_LOGS, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.FLATCAR_LOGS}.unloaded`, `colors.${FrameCarType.FLATCAR_LOGS}.partiallyloaded`, `colors.${FrameCarType.FLATCAR_LOGS}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={FlatcarCordwood} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FLATCAR_CORDWOOD, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FLATCAR_CORDWOOD, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FLATCAR_CORDWOOD, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.FLATCAR_CORDWOOD}.unloaded`, `colors.${FrameCarType.FLATCAR_CORDWOOD}.partiallyloaded`, `colors.${FrameCarType.FLATCAR_CORDWOOD}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={FlatcarStakes} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FLATCAR_STAKES, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FLATCAR_STAKES, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.FLATCAR_STAKES, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.FLATCAR_STAKES}.unloaded`, `colors.${FrameCarType.FLATCAR_STAKES}.partiallyloaded`, `colors.${FrameCarType.FLATCAR_STAKES}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Hopper} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.HOPPER, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.HOPPER, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.HOPPER, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.HOPPER}.unloaded`, `colors.${FrameCarType.HOPPER}.partiallyloaded`, `colors.${FrameCarType.HOPPER}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={HopperBB} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.HOPPERBB, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.HOPPERBB, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.HOPPERBB, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.HOPPERBB}.unloaded`, `colors.${FrameCarType.HOPPERBB}.partiallyloaded`, `colors.${FrameCarType.HOPPERBB}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Tanker} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.TANKER, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.TANKER, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.TANKER, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.TANKER}.unloaded`, `colors.${FrameCarType.TANKER}.partiallyloaded`, `colors.${FrameCarType.TANKER}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={TankerNCO} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.TANKERNCO, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.TANKERNCO, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.TANKERNCO, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.TANKER}.unloaded`, `colors.${FrameCarType.TANKER}.partiallyloaded`, `colors.${FrameCarType.TANKER}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Boxcar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.BOXCAR, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.BOXCAR, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.BOXCAR, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.BOXCAR}.unloaded`, `colors.${FrameCarType.BOXCAR}.partiallyloaded`, `colors.${FrameCarType.BOXCAR}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Stockcar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.STOCKCAR, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.STOCKCAR, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.STOCKCAR, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.STOCKCAR}.unloaded`, `colors.${FrameCarType.STOCKCAR}.partiallyloaded`, `colors.${FrameCarType.STOCKCAR}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={VentilatedBoxcar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.VENTILATED_BOXCAR_CC, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.VENTILATED_BOXCAR_CC, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.VENTILATED_BOXCAR_CC, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.VENTILATED_BOXCAR_CC}.unloaded`, `colors.${FrameCarType.VENTILATED_BOXCAR_CC}.partiallyloaded`, `colors.${FrameCarType.VENTILATED_BOXCAR_CC}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Watercar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.WATERCAR, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.WATERCAR, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.WATERCAR, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.WATERCAR}.unloaded`, `colors.${FrameCarType.WATERCAR}.partiallyloaded`, `colors.${FrameCarType.WATERCAR}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={OahuWaterCar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.OAHU_WATER_CAR, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.OAHU_WATER_CAR, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.OAHU_WATER_CAR, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.OAHU_WATER_CAR}.unloaded`, `colors.${FrameCarType.OAHU_WATER_CAR}.partiallyloaded`, `colors.${FrameCarType.VENTILATED_BOXCAR_CC}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={DrgwGondola33ft} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.DRGW_GONDOLA_33FT, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.DRGW_GONDOLA_33FT, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.DRGW_GONDOLA_33FT, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.DRGW_GONDOLA_33FT}.unloaded`, `colors.${FrameCarType.DRGW_GONDOLA_33FT}.partiallyloaded`, `colors.${FrameCarType.DRGW_GONDOLA_33FT}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Sidedumpcar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.SIDEDUMPCAR, 'unloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.SIDEDUMPCAR, 'partiallyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.SIDEDUMPCAR, 'fullyloaded' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.SIDEDUMPCAR}.unloaded`, `colors.${FrameCarType.SIDEDUMPCAR}.partiallyloaded`, `colors.${FrameCarType.SIDEDUMPCAR}.fullyloaded` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Caboose} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.CABOOSE ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.CABOOSE}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={DrgClass2Caboose} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.DRG_CLASS2_CABOOSE ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.DRG_CLASS2_CABOOSE}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={DsppBaggage} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.DSPP_BAGGAGE ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.DSPP_BAGGAGE}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Waycar} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.WAYCAR ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.WAYCAR}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={Plow} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.PLOW ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.PLOW}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td><img src={COACH_DSPRR_1} /></td>
                            <td><Form.Item name={[ 'colors', FrameCarType.COACH_DSPRR_1 ]}><input type='color' /></Form.Item></td>
                            <td />
                            <td />
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.${FrameCarType.COACH_DSPRR_1}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                    </tbody>
                </table>
            </Collapse.Panel>
            <Collapse.Panel header='Map Colors' key={'map'}>
                <table className='colorTable'>
                    <thead>
                        <tr>
                            <th style={{ width: '33%' }}>Map Element</th>
                            <th style={{ width: '33%' }}>Color</th>
                            <th style={{ width: '33%' }} />
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Track</td>
                            <td><Form.Item name={[ 'colors', 'spline', SplineType.TRACK.toString() ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.spline.${SplineType.TRACK}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Rail Deck</td>
                            <td><Form.Item name={[ 'colors', 'spline', SplineType.TRENDLE_TRACK.toString() ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.spline.${SplineType.TRENDLE_TRACK}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Variable Grade</td>
                            <td><Form.Item name={[ 'colors', 'spline', SplineType.VARIABLE_BANK.toString() ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.spline.${SplineType.VARIABLE_BANK}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Constant Grade</td>
                            <td><Form.Item name={[ 'colors', 'spline', SplineType.CONSTANT_BANK.toString() ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.spline.${SplineType.CONSTANT_BANK}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Variable Wall</td>
                            <td><Form.Item name={[ 'colors', 'spline', SplineType.VARIABLE_WALL.toString() ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.spline.${SplineType.VARIABLE_WALL}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Constant Wall</td>
                            <td><Form.Item name={[ 'colors', 'spline', SplineType.CONSTANT_WALL.toString() ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.spline.${SplineType.CONSTANT_WALL}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Wooden Bridge</td>
                            <td><Form.Item name={[ 'colors', 'spline', SplineType.WOODEN_BRIDGE.toString() ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.spline.${SplineType.WOODEN_BRIDGE}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Steel Bridge</td>
                            <td><Form.Item name={[ 'colors', 'spline', SplineType.IRON_BRIDGE.toString() ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.spline.${SplineType.IRON_BRIDGE}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Active Switch Track</td>
                            <td><Form.Item name={[ 'colors', 'switch', 'active' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.switch.active` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Inactive Switch Track</td>
                            <td><Form.Item name={[ 'colors', 'switch', 'inactive' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.switch.inactive` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Crossover</td>
                            <td><Form.Item name={[ 'colors', 'switch', 'cross' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.switch.cross` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Turntable</td>
                            <td><Form.Item name={[ 'colors', 'turntable', 'circle' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.turntable.circle` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Bumper</td>
                            <td><Form.Item name={[ 'colors', 'spline', SplineType.BUMPER.toString() ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.spline.${SplineType.BUMPER}` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                        <tr>
                            <td>Player</td>
                            <td><Form.Item name={[ 'colors', 'player' ]}><input type='color' /></Form.Item></td>
                            <td><Button
                                type="text"
                                onClick={() => store.reset( `colors.player` )}
                                title='Reset to default value'
                                className='reset'
                            ><ReloadOutlined /></Button></td>
                        </tr>
                    </tbody>
                </table>
            </Collapse.Panel>
        </Collapse>
    </Form>;
}