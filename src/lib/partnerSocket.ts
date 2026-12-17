import { io, Socket } from 'socket.io-client';
import { BASE_URL, REALTIME_ENABLED } from '@/constants';

let socket: Socket | null = null;

export const getPartnerSocket = () => {
    if (!socket) {
        socket = io(BASE_URL, {
            withCredentials: true,
            autoConnect: REALTIME_ENABLED,
            transports: ['websocket', 'polling'],
        });
    }
    return socket;
};

export const disconnectPartnerSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
};
