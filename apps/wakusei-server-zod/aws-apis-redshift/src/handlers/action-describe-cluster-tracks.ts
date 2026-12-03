import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeClusterTracks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeClusterTracks',
    description: 'Returns a list of all the available maintenance tracks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      Action: z.literal('DescribeClusterTracks'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeClusterTracks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeClusterTracks',
    description: 'Returns a list of all the available maintenance tracks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeClusterTracks'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
