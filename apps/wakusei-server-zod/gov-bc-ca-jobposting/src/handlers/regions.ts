import { os } from '@orpc/server'
import * as z from 'zod'
import { RegionSchema } from '../components'

export const getRegions = os
  .route({
    method: 'GET',
    path: '/regions',
    tags: ['Job Feed'],
    summary: 'Regions',
    description:
      "The Regions endpoint returns details of all of the\nregions defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
    successDescription: 'An array of regions',
  })
  .output(z.array(RegionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
