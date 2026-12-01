const propertiesRouter = require('express').Router();
const porpertiesController = require('../controllers/properties.controller');

const { verifyToken, authorizeRoles } = require('../middlewares/auth.middleware');
const { validateObjectId } = require('../middlewares/validate.middleware');
const {
  getProperties, getPropertyById, createProperty, updateProperties, deleteProperty
} = require('../controllers/properties.controller');

propertiesRouter.use(verifyToken);
/**
 * @swagger
 * /api/properties:
 *   get:
 *     summary: Consultar propiedades
 *     tags: [Propiedades]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [Piso, Casa, Finca]
 *       - in: query
 *         name: state
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Buscar por dirección
 *     responses:
 *       200:
 *         description: Lista de propiedades
 *       401:
 *         description: No autenticado
 */
propertiesRouter.get('/', getProperties);
/**
 * @swagger
 * /api/properties/{id}:
 *   get:
 *     summary: Consultar propiedad por ID
 *     tags: [Propiedades]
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
 *         description: Propiedad encontrada
 *       404:
 *         description: Propiedad no encontrada
 */
propertiesRouter.get('/:id', validateObjectId, getPropertyById);
/**
 * @swagger
 * /api/properties:
 *   post:
 *     summary: Crear propiedad
 *     tags: [Propiedades]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - address
 *               - type
 *               - description
 *               - ownedby
 *             properties:
 *               address:
 *                 type: string
 *               type:
 *                 type: string
 *                 enum: [Piso, Casa, Finca]
 *               description:
 *                 type: string
 *               ownedby:
 *                 type: string
 *     responses:
 *       201:
 *         description: Propiedad creada
 *       403:
 *         description: Acceso denegado
 */
propertiesRouter.post('/', authorizeRoles('Administrador'), createProperty);
/**
 * @swagger
 * /api/properties/{id}:
 *   patch:
 *     summary: Modificar propiedad
 *     tags: [Propiedades]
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
 *               address:
 *                 type: string
 *               type:
 *                 type: string
 *                 enum: [Piso, Casa, Finca]
 *               description:
 *                 type: string
 *               state:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Propiedad actualizada
 *       403:
 *         description: Acceso denegado
 *       404:
 *         description: Propiedad no encontrada
 */
propertiesRouter.patch('/:id', validateObjectId, authorizeRoles('Administrador'), updateProperties);
/**
 * @swagger
 * /api/properties/{id}:
 *   delete:
 *     summary: Desactivar propiedad
 *     tags: [Propiedades]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     description: Desactiva la propiedad mediante soft delete.
 *     responses:
 *       200:
 *         description: Propiedad desactivada
 *       403:
 *         description: Acceso denegado
 *       404:
 *         description: Propiedad no encontrada
 */
propertiesRouter.delete('/:id', validateObjectId, authorizeRoles('Administrador'), deleteProperty); // soft delete

module.exports = propertiesRouter;

