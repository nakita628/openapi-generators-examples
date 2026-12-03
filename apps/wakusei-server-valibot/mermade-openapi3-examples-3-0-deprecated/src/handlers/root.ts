import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({ method: 'GET', path: '/', deprecated: true })
  .input(v.object({ test: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
