import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { EntitiesSchema, EntityDataSchema, ErrorCodesSchema } from './components'

export const contract = {
  getEntities: oc
    .route({
      method: 'GET',
      path: '/entities',
      tags: ['entity-data'],
      summary: 'Obtiene el listado de entidades soportadas',
      description:
        'Obtiene el listado de entidades soportadas y la información necesaria para dibujar el formulario de login de la entidad.\n',
      successDescription: 'listado de entidades',
    })
    .output(v.array(EntitiesSchema)),
  postEntities: oc
    .route({
      method: 'POST',
      path: '/entities',
      tags: ['entity-data'],
      summary: 'Obtiene los activos financieros y el detalle de su composición',
      description:
        'Obtiene los activos financieros y el detalle de su composición de carteras de inversión compuestas por acciones o fondos, tarjetas de crédito, seguros y préstamos. Incluye información de titularidad de cada uno de los activos así como identificadores únicos que facilitan el tratamiento del dato. Es posible obtener datos Mock. Consulte con el equipo técnico cómo hacerlo.\n',
      successDescription: 'datos obtenidos de la entidad',
    })
    .output(v.array(EntityDataSchema)),
  getErrorCodes: oc
    .route({
      method: 'GET',
      path: '/error-codes',
      tags: ['entity-data'],
      summary: 'Listado de códigos de error',
      description:
        'Listado de códigos de error. Presta especial atención a que no todos los códigos de error deben recibir el mismo tratamiento por parte de tu aplicación. Ante un error de password incorrecto no debes reintentar la llamada con los mismos parámetros, pero ante un error que te indique que la entidad está en mantenimiento sí puedes reintentarlo. Pide una sesión técnica con nuestro equipo para resolver cualquier duda sobre la gestión de errores.\n',
      successDescription:
        'Códigos de error junto con su descripción, posible motivo y cómo proceder',
    })
    .input(v.object({ lang: v.optional(v.optional(v.picklist(['es', 'en']), 'es')) }))
    .output(v.array(ErrorCodesSchema)),
}
