const KpiCard = ({ title, value, unit, icon, color }) => {
  return (
    <div className={`p-4 rounded-lg shadow-md flex items-center justify-between ${color}`}>
      <div>
        <p className="text-sm opacity-80">{title}</p>
        <h3 className="text-2xl font-bold">{value} <span className="text-sm font-normal">{unit}</span></h3>
      </div>
      <div className="text-3xl opacity-50">
        {icon}
      </div>
    </div>
  );
};

export default KpiCard;