function Laser({ shipPosition, laserY }) {
  const positions = [
    "15%",
    "50%",
    "85%"
  ];

  return (
    <div
      className="laser"
      style={{
        left: positions[shipPosition],
        bottom: `${laserY}%`
      }}
    >
      🔴
    </div>
  );
}

export default Laser;