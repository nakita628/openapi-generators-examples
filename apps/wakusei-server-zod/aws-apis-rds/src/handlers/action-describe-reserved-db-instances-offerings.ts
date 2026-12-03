import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeReservedDBInstancesOfferings = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedDBInstancesOfferings',
    description: 'Lists available reserved DB instance offerings.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReservedDBInstancesOfferingId: z.string().exactOptional(),
      DBInstanceClass: z.string().exactOptional(),
      Duration: z.string().exactOptional(),
      ProductDescription: z.string().exactOptional(),
      OfferingType: z.string().exactOptional(),
      MultiAZ: z.stringbool().exactOptional(),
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
      Action: z.literal('DescribeReservedDBInstancesOfferings'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeReservedDBInstancesOfferings = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeReservedDBInstancesOfferings',
    description: 'Lists available reserved DB instance offerings.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeReservedDBInstancesOfferings'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
