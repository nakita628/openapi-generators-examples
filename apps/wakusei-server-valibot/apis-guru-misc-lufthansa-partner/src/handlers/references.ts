import { os } from '@orpc/server'
import * as v from 'valibot'

export const getReferencesSeatdetailsAircraftCodeCabinCode = os
  .route({
    method: 'GET',
    path: '/references/seatdetails/{aircraftCode}/{cabinCode}',
    tags: ['Reference Data'],
    summary: 'Seat Details',
    description:
      'A description of all available seat details by aircraft type. You can retrieve the full set or details for a particular aircraft type.',
  })
  .input(
    v.object({
      aircraftCode: v.string(),
      cabinCode: v.optional(v.string(), 'C'),
      lang: v.optional(v.string()),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
