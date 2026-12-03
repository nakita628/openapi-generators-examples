import { os } from '@orpc/server'
import * as z from 'zod'

export const getDb = os
  .route({ method: 'GET', path: '/db', description: 'Query domain database' })
  .input(z.object({ query: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
