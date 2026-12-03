import { os } from '@orpc/server'
import * as z from 'zod'
import { CapacityReservationFleetIdSchema } from '../components'

export const getActionCancelCapacityReservationFleets = os
  .route({
    method: 'GET',
    path: '/#Action=CancelCapacityReservationFleets',
    description:
      "<p>Cancels one or more Capacity Reservation Fleets. When you cancel a Capacity Reservation Fleet, the following happens:</p> <ul> <li> <p>The Capacity Reservation Fleet's status changes to <code>cancelled</code>.</p> </li> <li> <p>The individual Capacity Reservations in the Fleet are cancelled. Instances running in the Capacity Reservations at the time of cancelling the Fleet continue to run in shared capacity.</p> </li> <li> <p>The Fleet stops creating new Capacity Reservations.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      CapacityReservationFleetId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(CapacityReservationFleetIdSchema, z.any())),
      ),
      Action: z.literal('CancelCapacityReservationFleets'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelCapacityReservationFleets = os
  .route({
    method: 'POST',
    path: '/#Action=CancelCapacityReservationFleets',
    description:
      "<p>Cancels one or more Capacity Reservation Fleets. When you cancel a Capacity Reservation Fleet, the following happens:</p> <ul> <li> <p>The Capacity Reservation Fleet's status changes to <code>cancelled</code>.</p> </li> <li> <p>The individual Capacity Reservations in the Fleet are cancelled. Instances running in the Capacity Reservations at the time of cancelling the Fleet continue to run in shared capacity.</p> </li> <li> <p>The Fleet stops creating new Capacity Reservations.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CancelCapacityReservationFleets'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
