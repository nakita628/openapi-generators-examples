import { os } from '@orpc/server'
import * as z from 'zod'
import { CapacityReservationFleetIdSchema, FilterSchema } from '../components'

export const getActionDescribeCapacityReservationFleets = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCapacityReservationFleets',
    description: 'Describes one or more Capacity Reservation Fleets.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CapacityReservationFleetId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(CapacityReservationFleetIdSchema, z.any())),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeCapacityReservationFleets'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCapacityReservationFleets = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCapacityReservationFleets',
    description: 'Describes one or more Capacity Reservation Fleets.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeCapacityReservationFleets'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
