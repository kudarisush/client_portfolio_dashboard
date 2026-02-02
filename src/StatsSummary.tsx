import { Client } from './types';

export default function StatsSummary({ clients }: { clients: Client[] }) {
    // COMMON TRAVERSAL: Reduce is perfect for totals
    const totalValue = clients.reduce((sum, client) => sum + client.assets, 0);

    return (
        <div className="bg-gray-100 p-4 my-4 rounded">
            <p>Viewing <strong>{clients.length}</strong> clients</p>
            <p>Total Assets: <strong>${totalValue.toLocaleString()}</strong></p>
        </div>
    );
}