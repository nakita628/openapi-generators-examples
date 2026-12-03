import { os } from '@orpc/server'
import { OBReadParty2Schema } from '../components'

export const getParty = os
  .route({
    method: 'GET',
    path: '/party',
    tags: ['Parties'],
    summary: 'Get Party',
    description: 'Get Party',
    successDescription: 'Party Read',
  })
  .output(OBReadParty2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
