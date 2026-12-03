import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCancelCapacityReservation = os
  .route({
    method: 'GET',
    path: '/#Action=CancelCapacityReservation',
    description:
      "<p>Cancels the specified Capacity Reservation, releases the reserved capacity, and changes the Capacity Reservation's state to <code>cancelled</code>.</p> <p>Instances running in the reserved capacity continue running until you stop them. Stopped instances that target the Capacity Reservation can no longer launch. Modify these instances to either target a different Capacity Reservation, launch On-Demand Instance capacity, or run in any open Capacity Reservation that has matching attributes and sufficient capacity.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      CapacityReservationId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CancelCapacityReservation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#Action=CancelCapacityReservation',
    description:
      "<p>Cancels the specified Capacity Reservation, releases the reserved capacity, and changes the Capacity Reservation's state to <code>cancelled</code>.</p> <p>Instances running in the reserved capacity continue running until you stop them. Stopped instances that target the Capacity Reservation can no longer launch. Modify these instances to either target a different Capacity Reservation, launch On-Demand Instance capacity, or run in any open Capacity Reservation that has matching attributes and sufficient capacity.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CancelCapacityReservation'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
