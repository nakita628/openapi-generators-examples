import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSwatch = os
  .route({ method: 'GET', path: '/swatch/', summary: 'Generate a color swatch for any color' })
  .input(v.object({ color: v.string(), name: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
