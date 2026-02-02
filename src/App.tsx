import React, { useState, useEffect, useMemo } from 'react';
import { fetchClients } from './api';
import { Client, IndustryFilter } from './types';
import { ClientList } from './ClientList';
import StatsSummary from './StatsSummary';

export default function App() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<IndustryFilter>('All');

  useEffect(() => {
    fetchClients().then(response => {
        setClients(response)
        setLoading(false)
    }).catch(e => {
        console.log("Error" + e)
        setLoading(false)
    })
  }, []);

  const filteredClients = useMemo(() => {
    if (filter === "All")
        return clients
    else
        return clients.filter(client => (client.industry === filter))
  }, [clients, filter]);

  if (loading) return <div>Loading Portfolio...</div>;


  return (
      <div className="p-4">
        <h1 className="text-xl font-bold">Client Dashboard</h1>

        <select onChange={(e) => setFilter(e.target.value as IndustryFilter)}>
          <option value="All">All Industries</option>
          <option value="Finance">Finance</option>
          <option value="Tech">Tech</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Energy">Energy</option>
        </select>

        <StatsSummary clients={filteredClients} />
        <ClientList clients={filteredClients} />
      </div>
  );
}