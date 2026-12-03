import { os } from '@orpc/server'
import * as z from 'zod'

export const getParcelsPidsSiteIDOutputFormat = os
  .route({
    method: 'GET',
    path: '/parcels/pids/{siteID}.{outputFormat}',
    tags: ['parcels'],
    summary: 'Get a comma-separated string of all pids for a given site',
    description: 'Represents all parcel identifiers associated with an individual site',
    successDescription:
      'A comma-separated string containing all the parcel identifiers associated with the requested siteID',
  })
  .input(
    z.object({
      siteID: z.string(),
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
