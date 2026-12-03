import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(RegionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
