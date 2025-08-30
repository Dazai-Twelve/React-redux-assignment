import {type FC} from 'react';
import { useDispatch } from 'react-redux';
import { sadButtonClicked } from './actions';

type SadIncrementorProps={}
const SadIncrementor:FC<SadIncrementorProps>=()=>{
    const dispatch=useDispatch();
    function increment(){
        dispatch(sadButtonClicked);
    }
    return(
        <div className='m-4 font-bold'>
            <h3>Sad Today?</h3>
            <button className='bg-indigo-400 rounded-lg p-4 font-bold shadow-lg text-lg' onClick={increment}>Yes</button>
        </div>
    );
}
export default SadIncrementor;