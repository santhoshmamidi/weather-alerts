import React from 'react';
import AlertCard from './AlertCard';

const AlertFeed = ({ alerts }) => {
    if (!alerts || alerts.length === 0) {
        return <div className="no-alerts">No active weather alerts at this time.</div>;
    }

    return (
        <div className="alert-feed">
            {alerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
            ))}
        </div>
    );
};

export default AlertFeed;
