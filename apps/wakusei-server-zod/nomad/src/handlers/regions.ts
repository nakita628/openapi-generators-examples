import { os } from '@orpc/server'
import * as z from 'zod'

export const getRegions = os
  .route({ method: 'GET', path: '/regions', tags: ['Regions'] })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
