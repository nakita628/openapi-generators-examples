import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postCallsParticipantsAdd = os
  .route({
    method: 'POST',
    path: '/calls.participants.add',
    tags: ['calls.participants', 'calls'],
    description: 'Registers new participants added to a Call.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
