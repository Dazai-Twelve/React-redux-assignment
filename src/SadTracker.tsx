import {type FC} from 'react';
import { useSelector } from 'react-redux';
import { SadCountSelector } from './selectors';

type SadTrackerProps={

}
const SadTracker:FC<SadTrackerProps>=()=>{
    const sadCount=useSelector(SadCountSelector);

    return(
        <div className='bg-indigo-400 px-4 py-3 m-4 rounded-lg font-bold shadow-lg'>
            <h3 >Sad {sadCount} times.</h3>
        </div>
    );
}
export default SadTracker;