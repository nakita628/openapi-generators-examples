import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDb = os
  .route({ method: 'GET', path: '/db', description: 'Query domain database' })
  .input(v.object({ query: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
