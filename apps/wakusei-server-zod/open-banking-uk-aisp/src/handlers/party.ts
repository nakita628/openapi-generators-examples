import { os } from '@orpc/server'
import { OBReadParty2Schema } from '../components'

export const getParty = os
  .route({
    method: 'GET',
    path: '/party',
    tags: ['Parties'],
    summary: 'Get Party',
    description:
      'Retrieve details about the party that gave permission to the AISP to view an account(s).',
    successDescription: 'Parties Read',
  })
  .output(OBReadParty2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
