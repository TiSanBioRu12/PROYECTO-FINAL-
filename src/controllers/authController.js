const Usuario = require('../models/Usuario');

exports.login = async (req, res) => {
  // 1. Ver qué está llegando desde el HTML
  const { username, password } = req.body;

  console.log('------------------------------------------------');
  console.log(`🔍 [CONTROLLER] Intento de login recibido.`);
  console.log(`📥 [CONTROLLER] Usuario recibido: '${username}'`);
  console.log(`📥 [CONTROLLER] Password recibido: '${password}'`);

  try {
    const usuario = await Usuario.verificarCredenciales(username, password);

    if (usuario) {
      console.log('✅ [CONTROLLER] ¡Usuario encontrado!');
      res.json({
        success: true,
        mensaje: 'Login correcto',
        usuario: {
          id: usuario.id_usuario,
          nombre: usuario.nombre_completo,
          rol: usuario.rol,
        },
      });
    } else {
      console.log('❌ [CONTROLLER] Usuario no encontrado o contraseña incorrecta.');
      res.status(401).json({ success: false, error: 'Usuario o contraseña incorrectos' });
    }
  } catch (error) {
    console.error('🔥 [CONTROLLER] Error:', error);
    res.status(500).json({ success: false, error: 'Error en el servidor' });
  }
};
