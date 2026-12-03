import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      aircraftCode: z.string(),
      cabinCode: z.string().default('C'),
      lang: z.string().exactOptional(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
