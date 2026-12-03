import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSwatch = os
  .route({ method: 'GET', path: '/swatch/', summary: 'Generate a color swatch for any color' })
  .input(type({ color: type('string'), 'name?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
