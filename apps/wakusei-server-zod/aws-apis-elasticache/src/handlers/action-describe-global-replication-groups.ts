import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeGlobalReplicationGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeGlobalReplicationGroups',
    description:
      'Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalReplicationGroupId: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      ShowMemberInfo: z.stringbool().exactOptional(),
      Action: z.literal('DescribeGlobalReplicationGroups'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeGlobalReplicationGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeGlobalReplicationGroups',
    description:
      'Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeGlobalReplicationGroups'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
