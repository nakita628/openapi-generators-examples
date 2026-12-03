import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeClusterTracks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeClusterTracks',
    description: 'Returns a list of all the available maintenance tracks.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaintenanceTrackName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('DescribeClusterTracks'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeClusterTracks'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
