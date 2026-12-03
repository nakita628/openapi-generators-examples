import { os } from '@orpc/server'
import * as z from 'zod'

export const getSwatch = os
  .route({ method: 'GET', path: '/swatch/', summary: 'Generate a color swatch for any color' })
  .input(z.object({ color: z.string(), name: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
