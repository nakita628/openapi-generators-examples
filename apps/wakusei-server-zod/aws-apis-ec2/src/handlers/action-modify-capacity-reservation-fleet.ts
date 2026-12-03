import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyCapacityReservationFleet = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyCapacityReservationFleet',
    description:
      '<p>Modifies a Capacity Reservation Fleet.</p> <p>When you modify the total target capacity of a Capacity Reservation Fleet, the Fleet automatically creates new Capacity Reservations, or modifies or cancels existing Capacity Reservations in the Fleet to meet the new total target capacity. When you modify the end date for the Fleet, the end dates for all of the individual Capacity Reservations in the Fleet are updated accordingly.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CapacityReservationFleetId: z.string(),
      TotalTargetCapacity: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      EndDate: z.iso.datetime({ offset: true }).exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      RemoveEndDate: z.stringbool().exactOptional(),
      Action: z.literal('ModifyCapacityReservationFleet'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyCapacityReservationFleet = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyCapacityReservationFleet',
    description:
      '<p>Modifies a Capacity Reservation Fleet.</p> <p>When you modify the total target capacity of a Capacity Reservation Fleet, the Fleet automatically creates new Capacity Reservations, or modifies or cancels existing Capacity Reservations in the Fleet to meet the new total target capacity. When you modify the end date for the Fleet, the end dates for all of the individual Capacity Reservations in the Fleet are updated accordingly.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyCapacityReservationFleet'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
