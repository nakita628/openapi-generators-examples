import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBaggageBaggagetripandcontactSearchID = os
  .route({
    method: 'GET',
    path: '/baggage/baggagetripandcontact/{searchID}',
    tags: ['Baggage'],
    summary: 'Baggage Trip and Contact',
    description:
      'Retrieve passenger trip, contact and baggage details. This service is only accessible for LH privileged partners',
  })
  .input(type({ searchID: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
