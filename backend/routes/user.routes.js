const express = require('express');
const router = express.Router();

const {
  registerUser,
  loginUser,
  getCurrentUser,
  getUsers,
  getUserById,
  updateUserProfile,
  updateUserRoleOrStatus
} = require('../controllers/users.controller.js');

const {
  verifyToken,
  isAdmin,
  checkUserOwnership
} = require('../middlewares/auth.middleware.js');

const {
  validateRegister,
  validateLogin
} = require('../middlewares/validate.middleware.js');

// --- Rutas Públicas (con validación de entrada) ---

/**
 * @swagger
 * /api/users/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Usuarios]
 *     description: Registra una nueva cuenta de usuario.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario registrado
 *       400:
 *         description: Datos inválidos
 *       409:
 *         description: Usuario o email duplicado
 */
router.post('/register', validateRegister, registerUser);

/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags: [Usuarios]
 *     description: Autentica un usuario y devuelve un JWT.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login correcto
 *       401:
 *         description: Credenciales incorrectas
 */

router.post('/login', validateLogin, loginUser);

// --- Ruta de Sesión (Protección de rutas en Frontend) ---
// Debe ir antes de '/:id' para que Express no trate "me" como un ObjectId

/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Obtener usuario autenticado
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Datos del usuario actual
 *       401:
 *         description: Token inválido o ausente
 */

router.get('/me', verifyToken, getCurrentUser);

// --- Rutas Exclusivas de Administrador ---

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Listar usuarios
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     description: Operación exclusiva del administrador.
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *       403:
 *         description: Permisos insuficientes
 */

router.get('/', verifyToken, isAdmin, getUsers);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Consultar usuario por ID
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *       403:
 *         description: Acceso denegado
 *       404:
 *         description: Usuario no encontrado
 */

router.patch('/:id/permissions', verifyToken, isAdmin, updateUserRoleOrStatus);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Modificar perfil
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Perfil actualizado
 *       403:
 *         description: Acceso denegado
 */

// --- Rutas de Perfil (Propietario o Administrador) ---
router.get('/:id', verifyToken, checkUserOwnership, getUserById);

/**
 * @swagger
 * /api/users/{id}/permissions:
 *   patch:
 *     summary: Modificar rol o estado de un usuario
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [Administrador, Inquilino, Contratista]
 *               state:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Usuario actualizado
 *       403:
 *         description: Solo el administrador puede realizar esta operación
 */

router.put('/:id', verifyToken, checkUserOwnership, updateUserProfile);

module.exports = router;