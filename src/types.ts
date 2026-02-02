export interface Client {
    id: string;
    name: string;
    industry: 'Finance' | 'Tech' | 'Healthcare' | 'Energy';
    assets: number;
    isHighRisk: boolean;
}

export type IndustryFilter = 'All' | Client['industry'];