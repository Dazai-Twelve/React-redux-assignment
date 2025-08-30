import {type FC} from 'react';
import { useSelector } from 'react-redux';
import { happyCountSelector } from './selectors';

type HappyTrackerProps={

}
const HappyTracker:FC<HappyTrackerProps>=()=>{
    const happyCount=useSelector(happyCountSelector);
    return(
        <div className='bg-rose-400 px-4 py-3 m-4 rounded-lg font-bold shadow-lg '>
            <h3>Happy {happyCount} times.</h3>
        </div>
    );
}
export default HappyTracker;