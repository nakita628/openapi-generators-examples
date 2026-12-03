import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({ method: 'GET', path: '/', deprecated: true })
  .input(z.object({ test: z.string().meta({ deprecated: true }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
