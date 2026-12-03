import { os } from '@orpc/server'
import * as z from 'zod'

export const getAddress = os
  .route({ method: 'GET', path: '/{address}' })
  .input(z.object({ address: z.string() }))
  .output(z.object({ description: z.string().exactOptional(), trap: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
