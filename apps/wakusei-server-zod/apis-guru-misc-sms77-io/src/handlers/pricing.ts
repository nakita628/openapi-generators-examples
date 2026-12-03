import { os } from '@orpc/server'
import * as z from 'zod'

export const getPricing = os
  .route({ method: 'GET', path: '/pricing', tags: ['pricing'] })
  .input(z.object({ country: z.string().exactOptional(), format: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
