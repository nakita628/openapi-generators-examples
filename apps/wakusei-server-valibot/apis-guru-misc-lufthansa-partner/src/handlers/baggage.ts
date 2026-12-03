import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBaggageBaggagetripandcontactSearchID = os
  .route({
    method: 'GET',
    path: '/baggage/baggagetripandcontact/{searchID}',
    tags: ['Baggage'],
    summary: 'Baggage Trip and Contact',
    description:
      'Retrieve passenger trip, contact and baggage details. This service is only accessible for LH privileged partners',
  })
  .input(v.object({ searchID: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
