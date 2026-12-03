import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ReservedDBInstanceId: v.optional(v.string()),
      ReservedDBInstancesOfferingId: v.optional(v.string()),
      DBInstanceClass: v.optional(v.string()),
      Duration: v.optional(v.string()),
      ProductDescription: v.optional(v.string()),
      OfferingType: v.optional(v.string()),
      MultiAZ: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      LeaseId: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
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
      Action: v.literal('DescribeReservedDBInstances'),
      Version: v.literal('2014-10-31'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeReservedDBInstances'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
