import { os } from '@orpc/server'
import * as z from 'zod'

export const getBaggageBaggagetripandcontactSearchID = os
  .route({
    method: 'GET',
    path: '/baggage/baggagetripandcontact/{searchID}',
    tags: ['Baggage'],
    summary: 'Baggage Trip and Contact',
    description:
      'Retrieve passenger trip, contact and baggage details. This service is only accessible for LH privileged partners',
  })
  .input(z.object({ searchID: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
