import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      org: type('string').describe('All points within batch are written to this organization.'),
      'orgID?': type('string'),
      bucket: type('string').describe('All points within batch are written to this bucket.'),
      'precision?': WritePrecisionSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
