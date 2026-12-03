import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTypesId = os
  .route({
    method: 'GET',
    path: '/types/{id}',
    tags: ['type'],
    summary: 'getTypesById()',
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), key: type('string'), token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
