import { os } from '@orpc/server'
import * as z from 'zod'

export const getHello = os
  .route({ method: 'GET', path: '/hello' })
  .input(z.object({ name: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
