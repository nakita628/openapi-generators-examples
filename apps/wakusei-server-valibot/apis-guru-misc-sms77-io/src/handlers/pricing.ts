import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPricing = os
  .route({ method: 'GET', path: '/pricing', tags: ['pricing'] })
  .input(v.object({ country: v.optional(v.string()), format: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
