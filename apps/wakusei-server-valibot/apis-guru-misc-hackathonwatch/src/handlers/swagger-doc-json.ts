import { os } from '@orpc/server'

export const getSwaggerDocJson = os
  .route({
    method: 'GET',
    path: '/swagger_doc.json',
    tags: ['swagger_doc'],
    summary: 'Swagger compatible API description',
    successDescription: 'No response was specified',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
