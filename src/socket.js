import {io} from 'socket.io-client';
export const initsocket=()=>{
    
    const options={
        forceNew: true,
        'reconnectionAttempts':Infinity,
        'timeout':10000,
    
    };
    const socket=io(window.location.origin,options);
    return socket;
}