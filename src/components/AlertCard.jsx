import React, { useState } from 'react';

const AlertCard = ({ alert }) => {
    const [expanded, setExpanded] = useState(false);
    const { properties } = alert;

    const severityColor = {
        Extreme: 'alert-extreme',
        Severe: 'alert-severe',
        Moderate: 'alert-moderate',
        Minor: 'alert-minor',
        Unknown: 'alert-unknown'
    };

    const colorClass = severityColor[properties.severity] || 'alert-unknown';

    return (
        <div className={`alert-card ${colorClass} ${expanded ? 'expanded' : ''}`}>
            <div className="alert-header" onClick={() => setExpanded(!expanded)}>
                <div className="alert-title-group">
                    <h3 className="alert-event">{properties.event}</h3>
                    <span className="alert-area">{properties.areaDesc}</span>
                </div>
                <div className="alert-meta">
                    <span className={`severity-badge ${colorClass}-badge`}>{properties.severity}</span>
                    <span className="expand-icon">{expanded ? '−' : '+'}</span>
                </div>
            </div>
            {expanded && (
                <div className="alert-body">
                    <p className="alert-description">{properties.description}</p>
                    {properties.instruction && (
                        <div className="alert-instruction">
                            <strong>Instruction:</strong>
                            <p>{properties.instruction}</p>
                        </div>
                    )}
                    <div className="alert-footer">
                        <small>Sent: {new Date(properties.sent).toLocaleString()}</small>
                        <small>Expires: {new Date(properties.expires).toLocaleString()}</small>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AlertCard;
