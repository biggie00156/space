


     
function CreatureCard({ creature }) {
  return (
    <div className="creature-card">

      <div className="card-header">
        <span className="creature-icon">✦</span>

        <span className={`threat ${creature.threatLevel.toLowerCase()}`}>
          {creature.threatLevel} Threat
        </span>
      </div>

      <h2>{creature.name}</h2>

      <div className="creature-details">

        <p>
          <strong>Habitat:</strong>
          <span>{creature.habitat}</span>
        </p>

        <p>
          <strong>Threat Level:</strong>
          <span>{creature.threatLevel}</span>
        </p>

        <p>
          <strong>Endangered:</strong>
          <span>
            {creature.isEndangered ? "Yes" : "No"}
          </span>
        </p>

      </div>

      <div className={`status ${creature.isEndangered ? "endangered" : "safe"}`}>
        {creature.isEndangered
          ? "Endangered Species"
          : "Not Endangered"}
      </div>

    </div>
  );
}

export default CreatureCard;
