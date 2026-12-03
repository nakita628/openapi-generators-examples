import { os } from '@orpc/server'
import { type } from 'arktype'
import { EntitiesSchema, EntityDataSchema } from '../components'

export const getEntities = os
  .route({
    method: 'GET',
    path: '/entities',
    tags: ['entity-data'],
    summary: 'Obtiene el listado de entidades soportadas',
    description:
      'Obtiene el listado de entidades soportadas y la información necesaria para dibujar el formulario de login de la entidad.\n',
    successDescription: 'listado de entidades',
  })
  .output(type(EntitiesSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEntities = os
  .route({
    method: 'POST',
    path: '/entities',
    tags: ['entity-data'],
    summary: 'Obtiene los activos financieros y el detalle de su composición',
    description:
      'Obtiene los activos financieros y el detalle de su composición de carteras de inversión compuestas por acciones o fondos, tarjetas de crédito, seguros y préstamos. Incluye información de titularidad de cada uno de los activos así como identificadores únicos que facilitan el tratamiento del dato. Es posible obtener datos Mock. Consulte con el equipo técnico cómo hacerlo.\n',
    successDescription: 'datos obtenidos de la entidad',
  })
  .output(type(EntityDataSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
