import { os } from '@orpc/server'
import * as z from 'zod'
import { RegionSchema } from '../components'

export const getSharedRegions = os
  .route({
    method: 'GET',
    path: '/shared-regions',
    tags: ['regions'],
    summary: 'List all shared regions',
    successDescription: 'List of all shared regions',
  })
  .output(z.array(RegionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
