import { os } from '@orpc/server'
import * as z from 'zod'

export const putPreflightAutocheckinTicketnumber = os
  .route({
    method: 'PUT',
    path: '/preflight/autocheckin/{ticketnumber}',
    tags: ['Preflight'],
    summary: 'Auto Check-In',
    description:
      'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
  })
  .input(z.object({ ticketnumber: z.string(), emailAddress: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
