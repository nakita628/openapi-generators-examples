import { os } from '@orpc/server'

export const putFormPrimitive = os
  .route({
    method: 'PUT',
    path: '/form/primitive',
    summary: 'Form style serialization',
    description: 'Form style serialization',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
