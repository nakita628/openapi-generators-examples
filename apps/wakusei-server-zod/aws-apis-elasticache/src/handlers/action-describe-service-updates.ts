import { os } from '@orpc/server'
import * as z from 'zod'
import { ServiceUpdateStatusSchema } from '../components'

export const getActionDescribeServiceUpdates = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeServiceUpdates',
    description: 'Returns details of the service updates',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ServiceUpdateName: z.string().exactOptional(),
      ServiceUpdateStatus: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ServiceUpdateStatusSchema).max(3),
        )
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeServiceUpdates'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeServiceUpdates = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeServiceUpdates',
    description: 'Returns details of the service updates',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeServiceUpdates'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
