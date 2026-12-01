
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API - Plataforma de Gestión de Tickets',
      version: '1.0.0',
      description: 'API REST para la gestión de propiedades, usuarios y tickets de soporte.'
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor local'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        Ticket: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              example: '65f123456789abcdef123456'
            },
            subject: {
              type: 'string',
              example: 'Problema con la electricidad'
            },
            body: {
              type: 'string',
              example: 'La luz de la cocina no funciona.'
            },
            category: {
              type: 'string',
              enum: ['Fontaneria', 'Electricidad', 'Reparacion', 'Otros']
            },
            priority: {
              type: 'string',
              enum: ['Baja', 'Media', 'Alta']
            },
            state: {
              type: 'string',
              enum: ['Creado', 'Asignado', 'En proceso', 'Finalizado']
            }
          }
        },
        Property: {
          type: 'object',
          properties: {
            _id: {
              type: 'string'
            },
            address: {
              type: 'string',
              example: 'Calle Mayor 10'
            },
            type: {
              type: 'string',
              enum: ['Piso', 'Casa', 'Finca']
            },
            description: {
              type: 'string'
            },
            state: {
              type: 'boolean',
              example: true
            },
            ownedby: {
              type: 'string'
            }
          }
        },
        User: {
          type: 'object',
          properties: {
            _id: {
              type: 'string'
            },
            username: {
              type: 'string'
            },
            email: {
              type: 'string'
            },
            role: {
              type: 'string',
              enum: ['Administrador', 'Inquilino', 'Contratista']
            },
            state: {
              type: 'boolean'
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
