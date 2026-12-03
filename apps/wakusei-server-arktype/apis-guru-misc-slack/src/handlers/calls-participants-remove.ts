import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postCallsParticipantsRemove = os
  .route({
    method: 'POST',
    path: '/calls.participants.remove',
    tags: ['calls.participants', 'calls'],
    description: 'Registers participants removed from a Call.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
