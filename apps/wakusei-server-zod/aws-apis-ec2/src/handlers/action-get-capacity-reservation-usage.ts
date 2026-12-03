import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetCapacityReservationUsage = os
  .route({
    method: 'GET',
    path: '/#Action=GetCapacityReservationUsage',
    description:
      "Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it shows usage information for the Capacity Reservation owner and each Amazon Web Services account that is currently using the shared capacity. If the Capacity Reservation is not shared, it shows only the Capacity Reservation owner's usage.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      CapacityReservationId: z.string(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetCapacityReservationUsage'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetCapacityReservationUsage = os
  .route({
    method: 'POST',
    path: '/#Action=GetCapacityReservationUsage',
    description:
      "Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it shows usage information for the Capacity Reservation owner and each Amazon Web Services account that is currently using the shared capacity. If the Capacity Reservation is not shared, it shows only the Capacity Reservation owner's usage.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetCapacityReservationUsage'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
