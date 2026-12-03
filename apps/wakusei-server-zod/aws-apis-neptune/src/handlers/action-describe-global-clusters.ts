import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeGlobalClusters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeGlobalClusters',
    description:
      'Returns information about Neptune global database clusters. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalClusterIdentifier: z
        .string()
        .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
        .min(1)
        .max(255)
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeGlobalClusters'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeGlobalClusters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeGlobalClusters',
    description:
      'Returns information about Neptune global database clusters. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeGlobalClusters'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
