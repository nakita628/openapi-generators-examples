import { os } from '@orpc/server'
import * as z from 'zod'

export const getTypesId = os
  .route({
    method: 'GET',
    path: '/types/{id}',
    tags: ['type'],
    summary: 'getTypesById()',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
