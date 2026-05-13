/**
 * Controlador de Usuarios
 * Maneja las peticiones HTTP relacionadas con usuarios
 */

const { sendSuccess, sendError } = require('../handlers/responseHandler');
const usuarioService = require('../services/usuarioService');
const { createUsuarioSchema, updateUsuarioSchema } = require('../validations/usuarioValidation');

/**
 * POST /usuarios
 * Crea un nuevo usuario
 */
const crearUsuario = async (req, res) => {
  try {
    // 1. Validamos los datos de entrada con Joi
    const { error, value } = createUsuarioSchema.validate(req.body);

    if (error) {
      return sendError(
        res,
        'Error en validación de datos',
        400,
        error.details.map(err => err.message)
      );
    }

    // 2. Llamamos al servicio para crear el usuario
    const usuarioCreado = await usuarioService.crearUsuario(value);

    // 3. Respondemos con éxito
    return sendSuccess(
      res,
      usuarioCreado,
      'Usuario creado exitosamente',
      201
    );
  } catch (error) {
    console.error(error);
    return sendError(res, 'Error al crear usuario', 500);
  }
};

/**
 * GET /usuarios
 * Obtiene todos los usuarios
 */
const obtenerTodosLosUsuarios = async (req, res) => {
  try {
    // TODO: Paso 1 - Llamar al servicio obtenerTodosLosUsuarios()
    const listausuarios = await usuarioService.obtenerTodosLosUsuarios();
    // en listausuarios de va guardar todos los usuarios que se obtuvieron de la base de datos.
    // TODO: Paso 2 - Retornar los usuarios con sendSuccess()
    return sendSuccess(res, listausuarios, 'Usuarios obtenidos correctamente');
    //esto envía una respuesta exitosa con los usuarios y un mensaje.

    return sendError(res, 'Endpoint no implementado', 501);
  } catch (error) {
    return sendError(res, 'Error al obtener usuarios', 500);
  }
};

/**
 * GET /usuarios/:id
 * Obtiene un usuario específico por ID
 */
const obtenerUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    // TODO: Paso 1 - Llamar al servicio obtenerUsuarioPorId(id)
    const resultado = await usuarioService.obtenerUsuarioPorId(id);
    //Busca el usuario  por el id  y lo guarda  en la variable  resultado
    // TODO: Paso 2 - Si no existe (null), retornar sendError con 404
    if (!resultado) {
      return sendError(
        res,
        'Usuario no encontrado',
        404
      );
    }// sino en contro al usuario retorna el mensaje
    // TODO: Paso 3 - Si existe, retornar con sendSuccess()
     return sendSuccess(
      res,
      resultado,
      'Usuario obtenido correctamente'
    );//si en contro al usuario retorna el mensaje

  } catch (error) {
    return sendError(res, 'Error al obtener usuario', 500);
  }
};

const actualizarUsuario = async (req, res) => {
  try {
    // TODO: Paso 1 - Validar los datos con updateUsuarioSchema
    const validacion_datos = updateUsuarioSchema.validate(req.body);
    
    // valida si los datos que dio el usuario estan bien
    if (validacion_datos.error) {
      return sendError(res, validacion_datos.error.message, 400);
    }

    // TODO: Paso 2 - Obtener el ID de req.params
    const id = req.params.id;
    
    // con req.params trae el id que viene en la URL y lo guarda en la variable id

    // TODO: Paso 3 - Llamar al servicio actualizarUsuario(id, value)
    const actualizados = await usuarioService.actualizarUsuario(
      id,
      validacion_datos.value
    );

    // Actualiza el usuario usando el id con sus nuevos datos y lo guarda en la variable actualizados

    // TODO: Paso 4 - Si retorna null, enviar error 404
    if (!actualizados) {
      return sendError(res, 'El usuario no existe', 404);
    }

    // es para ver si el usuario realmente existe

    // TODO: Paso 5 - Si todo está bien, responder con sendSuccess()
    return sendSuccess(
      res,
      actualizados,
      'El usuario se actualizo'
    );

  } catch (error) {
    return sendError(res, 'Error al actualizar usuario', 500);
  }
};


/**
 * DELETE /usuarios/:id
 * Elimina un usuario
 */
const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    // TODO: Paso 1 - Llamar al servicio eliminarUsuario(id)
    const removed = await usuarioService.eliminarUsuario(id);
    // elimina al usuario  con ese id y guarda el resultado en removed
    // TODO: Paso 2 - Si retorna false, enviar error 404
   if (!removed) {
      return sendError(
        res,
        'El usuario no se encontro',
        404
      );
    }
    // si el usuario no existe retorna el mensaje
    // TODO: Paso 3 - Responder con sendSuccess()
      return sendSuccess(
      res,
      removed,
      'El usuario se elimino correctamente'
    );

    return sendError(res, 'Endpoint no implementado', 501);
  } catch (error) {
    return sendError(res, 'Error al eliminar usuario', 500);
  }
};

module.exports = {
  crearUsuario,
  obtenerTodosLosUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario
};
