const path = require('path');

exports.mostrarDashboard = (req, res) => {
  res.sendFile(path.join(__dirname, '../../vistas/dashboard.html'));
};
