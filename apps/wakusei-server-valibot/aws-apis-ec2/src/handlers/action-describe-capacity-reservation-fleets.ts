import { os } from '@orpc/server'
import * as v from 'valibot'
import { CapacityReservationFleetIdSchema, FilterSchema } from '../components'

export const getActionDescribeCapacityReservationFleets = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCapacityReservationFleets',
    description: 'Describes one or more Capacity Reservation Fleets.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CapacityReservationFleetId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([CapacityReservationFleetIdSchema, v.any()])),
        ),
      ),
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeCapacityReservationFleets'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeCapacityReservationFleets'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
