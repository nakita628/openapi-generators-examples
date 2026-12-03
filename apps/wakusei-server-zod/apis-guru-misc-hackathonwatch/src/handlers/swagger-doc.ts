import { os } from '@orpc/server'
import * as z from 'zod'

export const getSwaggerDocNameJson = os
  .route({
    method: 'GET',
    path: '/swagger_doc/{name}.json',
    tags: ['swagger_doc'],
    summary: 'Swagger compatible API description for specific API',
    successDescription: 'No response was specified',
  })
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
