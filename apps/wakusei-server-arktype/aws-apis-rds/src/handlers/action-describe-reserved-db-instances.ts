import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeReservedDBInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedDBInstances',
    description:
      'Returns information about reserved DB instances for this account, or about a specified reserved DB instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ReservedDBInstanceId?': type('string'),
      'ReservedDBInstancesOfferingId?': type('string'),
      'DBInstanceClass?': type('string'),
      'Duration?': type('string'),
      'ProductDescription?': type('string'),
      'OfferingType?': type('string'),
      'MultiAZ?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'LeaseId?': type('string'),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeReservedDBInstances'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeReservedDBInstances = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeReservedDBInstances',
    description:
      'Returns information about reserved DB instances for this account, or about a specified reserved DB instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeReservedDBInstances'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
