import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeGlobalReplicationGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeGlobalReplicationGroups',
    description:
      'Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalReplicationGroupId: v.optional(v.string()),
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
      Marker: v.optional(v.string()),
      ShowMemberInfo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeGlobalReplicationGroups'),
      Version: v.literal('2015-02-02'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeGlobalReplicationGroups'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
