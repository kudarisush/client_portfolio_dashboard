import {Client} from "./types";
import './App.css'
interface ClientListProps {
    clients: Client[];
}
export const ClientList = ({clients}: ClientListProps) => {
    console.log({clients})

    return (
        <>
            <div className={"container header"} >
                <div><b>Name</b></div>
                <div>Industry</div>
                <div>Asset Value</div>
                <div>High Risk Investor</div>
            </div>

            {clients.map((client) =>
                <div key={client?.id} className={"container"}>
                    <div><b>{client?.name}</b></div>
                    <div>{client?.industry}</div>
                    <div>{client?.assets}</div>
                    <div>{client.isHighRisk.toString()}</div>
                    <div><button>TOGGLE RISK</button></div>
                </div>
            )}
        </>
    )
}