import { os } from '@orpc/server'
import { type } from 'arktype'

export const putLprReprocess = os
  .route({
    method: 'PUT',
    path: '/lpr/reprocess',
    tags: ['Classification'],
    summary: 'Reprocess a license plate',
    description:
      '**Access:** Admin role required.\n\nReprocesses a license plate image to update the plate.\n    Requires license plate recognition to be enabled in the configuration. The event_id\n    must exist in the database. Returns a success message or an error if license plate\n    recognition is not enabled or the event_id is invalid.',
    successDescription: 'Successful Response',
  })
  .input(type({ event_id: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
