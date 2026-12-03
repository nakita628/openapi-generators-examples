import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTypesId = os
  .route({
    method: 'GET',
    path: '/types/{id}',
    tags: ['type'],
    summary: 'getTypesById()',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
