import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      org: z
        .string()
        .meta({ description: 'All points within batch are written to this organization.' }),
      orgID: z.string().exactOptional(),
      bucket: z
        .string()
        .meta({ description: 'All points within batch are written to this bucket.' }),
      precision: WritePrecisionSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
