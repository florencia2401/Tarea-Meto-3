/**
 * Servicio de Usuarios
 * Contiene la lógica de negocio para gestionar usuarios
 */

const db = require('../config/db');
const Usuario = require('../entities/Usuario');

const usuarioRepository = db.getRepository(Usuario);

/**
 * Crear un nuevo usuario
 * @param {Object} datosUsuario - { nombre, apellido, email, edad }
 * @returns {Object} El usuario creado
 */
const crearUsuario = async (datosUsuario) => {
  const nuevoUsuario = usuarioRepository.create(datosUsuario);
  return await usuarioRepository.save(nuevoUsuario);
};

/**
 * Obtener todos los usuarios
 * @returns {Array} Array de todos los usuarios
 */
const obtenerTodosLosUsuarios = async () => {
  // TODO: Implementar la obtención de todos los usuarios
  // Ayudita: Usa usuarioRepository.find()
 const todos_usuarios = await usuarioRepository.find();
  // todos los usuarios desde el repository(hace consulta bd) y se guarda en  todos_usuarios
  return todos_usuarios;
};

/**
 * Obtener un usuario por ID
 * @param {Number} id - ID del usuario
 * @returns {Object|null} El usuario encontrado o null
 */
const obtenerUsuarioPorId = async (id) => {
  // TODO: Implementar la obtención de un usuario por ID
  // Ayudita: Usa usuarioRepository.findOneBy({ id })
  const usuario_obtenido = await usuarioRepository.findOneBy({ id });
  //findOneBy busca un solo registro en este cado id
  // busca usuario en la base de datos por el id  y guarda el usuario_obtenido.
  return usuario_obtenido;
};

/**
 * Actualizar un usuario existente
 * @param {Number} id - ID del usuario
 * @param {Object} datosActualizados - Campos a actualizar
 * @returns {Object|null} El usuario actualizado o null si no existe
 */
const actualizarUsuario = async (id, datosActualizados) => {
  // TODO: Implementar la actualización de un usuario
  // Ayudita: Primero usa usuarioRepository.update(id, datosActualizados)
  await usuarioRepository.update(id, datosActualizados);
  //actualiza a un usuario en la base de datos usando el id
  //update para modificar datos existentes
  // Y luego retorna el usuario actualizado usando obtenerUsuarioPorId(id)
   return  await obtenerUsuarioPorId(id);
   // tiene que volver a consultar porque el update no teda el usuario actualizado
};

/**
 * Eliminar un usuario
 * @param {Number} id - ID del usuario
 * @returns {boolean} true si se eliminó, false si no existe
 */
const eliminarUsuario = async (id) => {
  // TODO: Implementar la eliminación de un usuario
  // Ayudita: Usa usuarioRepository.delete(id) y verifica result.affected
   const eliminado = await usuarioRepository.delete(id);
   //elimina un usuario de la base de datos usando el id
  return eliminado.affected > 0;
  // esto convierte ele resultado en verdadero o falso 
};

module.exports = {
  crearUsuario,
  obtenerTodosLosUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario
};
