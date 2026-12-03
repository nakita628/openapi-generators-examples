import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAddress = os
  .route({ method: 'GET', path: '/{address}' })
  .input(type({ address: type('string') }))
  .output(type({ 'description?': 'string', 'trap?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
