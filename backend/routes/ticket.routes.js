const ticketsRouter = require('express').Router();
const ticketsController = require('../controllers/tickets.controller');

const { verifyToken, authorizeRoles } = require('../middlewares/auth.middleware');
const { validateObjectId } = require('../middlewares/validate.middleware');
const {
  createTicket, getTickets, getTicketById, assignTicket, updateTicketStatus,
  addTicketReply, deleteTicket, getWorkerTicketMetrics, getAdminTicketMetrics
} = require('../controllers/tickets.controller');

ticketsRouter.use(verifyToken);
/**
 * @swagger
 * /api/tickets/metrics/worker:
 *   get:
 *     summary: Consultar métricas del contratista
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Métricas del contratista
 *       403:
 *         description: Acceso denegado
 */
ticketsRouter.get('/metrics/worker', authorizeRoles('Contratista'), getWorkerTicketMetrics);
/**
 * @swagger
 * /api/tickets/metrics/admin:
 *   get:
 *     summary: Consultar métricas administrativas
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Métricas globales
 *       403:
 *         description: Acceso denegado
 */
ticketsRouter.get('/metrics/admin', authorizeRoles('Administrador'), getAdminTicketMetrics);
/**
 * @swagger
 * /api/tickets:
 *   post:
 *     summary: Crear ticket
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subject
 *               - body
 *               - category
 *             properties:
 *               subject:
 *                 type: string
 *               body:
 *                 type: string
 *               category:
 *                 type: string
 *                 enum: [Fontaneria, Electricidad, Reparacion, Otros]
 *               priority:
 *                 type: string
 *                 enum: [Baja, Media, Alta]
 *               assignedToProperty:
 *                 type: string
 *     responses:
 *       201:
 *         description: Ticket creado
 *       400:
 *         description: Datos inválidos
 *       401:
 *         description: No autenticado
 */
ticketsRouter.post('/', authorizeRoles('Inquilino', 'Administrador'), createTicket);
/**
 * @swagger
 * /api/tickets:
 *   get:
 *     summary: Consultar tickets
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum: [Baja, Media, Alta]
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: propertyId
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de tickets
 *       401:
 *         description: No autenticado
 */
ticketsRouter.get('/', getTickets);
/**
 * @swagger
 * /api/tickets/{id}:
 *   get:
 *     summary: Consultar ticket por ID
 *     tags: [Tickets]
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
 *         description: Ticket encontrado
 *       403:
 *         description: Acceso denegado
 *       404:
 *         description: Ticket no encontrado
 */
ticketsRouter.get('/:id', validateObjectId, getTicketById);
/**
 * @swagger
 * /api/tickets/{id}/assign:
 *   patch:
 *     summary: Asignar ticket a contratista
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - agentId
 *             properties:
 *               agentId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Ticket asignado
 *       403:
 *         description: Acceso denegado
 */
ticketsRouter.patch('/:id/assign', validateObjectId, authorizeRoles('Administrador'), assignTicket);
/**
 * @swagger
 * /api/tickets/{id}/status:
 *   patch:
 *     summary: Modificar estado o prioridad del ticket
 *     tags: [Tickets]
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
 *               state:
 *                 type: string
 *                 enum: [Creado, Asignado, En proceso, Finalizado]
 *               priority:
 *                 type: string
 *                 enum: [Baja, Media, Alta]
 *     responses:
 *       200:
 *         description: Ticket actualizado
 *       403:
 *         description: Acceso denegado
 */
ticketsRouter.patch('/:id/status', validateObjectId, authorizeRoles('Administrador', 'Contratista'), updateTicketStatus);
/**
 * @swagger
 * /api/tickets/{id}/replies:
 *   post:
 *     summary: Añadir respuesta a ticket
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - message
 *             properties:
 *               message:
 *                 type: string
 *     responses:
 *       200:
 *         description: Respuesta añadida
 *       403:
 *         description: Acceso denegado
 */
ticketsRouter.post('/:id/replies', validateObjectId, addTicketReply);
/**
 * @swagger
 * /api/tickets/{id}:
 *   delete:
 *     summary: Eliminar ticket
 *     tags: [Tickets]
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
 *         description: Ticket eliminado
 *       403:
 *         description: Acceso denegado
 *       404:
 *         description: Ticket no encontrado
 */
ticketsRouter.delete('/:id', validateObjectId, authorizeRoles('Administrador'), deleteTicket);

module.exports = ticketsRouter;