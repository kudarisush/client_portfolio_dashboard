import { Client } from './types';
import { MOCK_DATA } from './MOCK_DATA';

export const fetchClients = (): Promise<Client[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_DATA), 800);
    });
};