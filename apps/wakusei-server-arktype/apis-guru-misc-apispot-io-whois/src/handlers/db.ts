import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDb = os
  .route({ method: 'GET', path: '/db', description: 'Query domain database' })
  .input(type({ query: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
