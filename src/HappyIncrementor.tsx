import {type FC} from 'react';
import { useDispatch } from 'react-redux';
import { happyButtonClicked } from './actions';

type HappyIncrementorProps={

}
const HappyIncrementor:FC<HappyIncrementorProps>=()=>{
    const dispatch=useDispatch();
    function increment(){
        dispatch(happyButtonClicked);
    }
    return(
        <div className='m-4 font-bold'>
            <h3>Happy Today?</h3>
            <button className='bg-rose-400 rounded-lg p-4 font-bold shadow-lg text-lg' onClick={increment}>Yes</button>
        </div>
    );
}
export default HappyIncrementor;