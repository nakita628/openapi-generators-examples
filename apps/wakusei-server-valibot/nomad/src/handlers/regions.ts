import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRegions = os
  .route({ method: 'GET', path: '/regions', tags: ['Regions'] })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
