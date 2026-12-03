import { os } from '@orpc/server'
import * as v from 'valibot'
import { ErrorCodesSchema } from '../components'

export const getErrorCodes = os
  .route({
    method: 'GET',
    path: '/error-codes',
    tags: ['entity-data'],
    summary: 'Listado de códigos de error',
    description:
      'Listado de códigos de error. Presta especial atención a que no todos los códigos de error deben recibir el mismo tratamiento por parte de tu aplicación. Ante un error de password incorrecto no debes reintentar la llamada con los mismos parámetros, pero ante un error que te indique que la entidad está en mantenimiento sí puedes reintentarlo. Pide una sesión técnica con nuestro equipo para resolver cualquier duda sobre la gestión de errores.\n',
    successDescription: 'Códigos de error junto con su descripción, posible motivo y cómo proceder',
  })
  .input(v.object({ lang: v.optional(v.optional(v.picklist(['es', 'en']), 'es')) }))
  .output(v.array(ErrorCodesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
