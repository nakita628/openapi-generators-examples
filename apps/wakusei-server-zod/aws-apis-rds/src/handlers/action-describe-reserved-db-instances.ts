import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ReservedDBInstanceId: z.string().exactOptional(),
      ReservedDBInstancesOfferingId: z.string().exactOptional(),
      DBInstanceClass: z.string().exactOptional(),
      Duration: z.string().exactOptional(),
      ProductDescription: z.string().exactOptional(),
      OfferingType: z.string().exactOptional(),
      MultiAZ: z.stringbool().exactOptional(),
      LeaseId: z.string().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeReservedDBInstances'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeReservedDBInstances'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
