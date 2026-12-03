import { os } from '@orpc/server'
import { type } from 'arktype'

export const putPreflightAutocheckinTicketnumber = os
  .route({
    method: 'PUT',
    path: '/preflight/autocheckin/{ticketnumber}',
    tags: ['Preflight'],
    summary: 'Auto Check-In',
    description:
      'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
  })
  .input(type({ ticketnumber: type('string'), emailAddress: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
