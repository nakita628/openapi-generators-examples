import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeUserGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeUserGroups',
    description: 'Returns a list of user groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserGroupId: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeUserGroups'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeUserGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeUserGroups',
    description: 'Returns a list of user groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeUserGroups'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
