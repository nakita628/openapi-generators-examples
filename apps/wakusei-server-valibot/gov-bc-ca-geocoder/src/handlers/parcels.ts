import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      siteID: v.string(),
      outputFormat: v.optional(
        v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
        'json',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
