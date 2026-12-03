import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetGroupsForCapacityReservation = os
  .route({
    method: 'GET',
    path: '/#Action=GetGroupsForCapacityReservation',
    description: 'Lists the resource groups to which a Capacity Reservation has been added.',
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
      Action: z.literal('GetGroupsForCapacityReservation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetGroupsForCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#Action=GetGroupsForCapacityReservation',
    description: 'Lists the resource groups to which a Capacity Reservation has been added.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetGroupsForCapacityReservation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
