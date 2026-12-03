import { os } from '@orpc/server'
import * as v from 'valibot'
import { WritePrecisionSchema } from '../components'

export const postWrite = os
  .route({
    method: 'POST',
    path: '/write',
    tags: ['Write'],
    summary: 'Write time series data into InfluxDB',
    successStatus: 204,
    successDescription: 'Write data is correctly formatted and accepted for writing to the bucket.',
  })
  .input(
    v.object({
      org: v.pipe(
        v.string(),
        v.description('All points within batch are written to this organization.'),
      ),
      orgID: v.optional(v.string()),
      bucket: v.pipe(
        v.string(),
        v.description('All points within batch are written to this bucket.'),
      ),
      precision: v.optional(WritePrecisionSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
