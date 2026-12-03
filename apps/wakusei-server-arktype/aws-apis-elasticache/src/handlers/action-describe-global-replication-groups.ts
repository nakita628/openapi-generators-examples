import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeGlobalReplicationGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeGlobalReplicationGroups',
    description:
      'Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'GlobalReplicationGroupId?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      'ShowMemberInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeGlobalReplicationGroups'"),
      Version: type("'2015-02-02'"),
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
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeGlobalReplicationGroups'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
