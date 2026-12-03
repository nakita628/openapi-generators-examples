import { os } from '@orpc/server'
import { type } from 'arktype'

export const getReferencesSeatdetailsAircraftCodeCabinCode = os
  .route({
    method: 'GET',
    path: '/references/seatdetails/{aircraftCode}/{cabinCode}',
    tags: ['Reference Data'],
    summary: 'Seat Details',
    description:
      'A description of all available seat details by aircraft type. You can retrieve the full set or details for a particular aircraft type.',
  })
  .input(type({ aircraftCode: type('string'), cabinCode: type('string'), 'lang?': type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
