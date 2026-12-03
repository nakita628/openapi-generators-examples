import { os } from '@orpc/server'
import * as v from 'valibot'
import { RegionSchema } from '../components'

export const getSharedRegions = os
  .route({
    method: 'GET',
    path: '/shared-regions',
    tags: ['regions'],
    summary: 'List all shared regions',
    successDescription: 'List of all shared regions',
  })
  .output(v.array(RegionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
