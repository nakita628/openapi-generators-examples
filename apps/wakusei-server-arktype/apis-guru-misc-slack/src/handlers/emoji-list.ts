import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getEmojiList = os
  .route({
    method: 'GET',
    path: '/emoji.list',
    tags: ['emoji'],
    description: 'Lists custom emoji for a team.',
    successDescription: 'Typical success response',
  })
  .input(type({ token: type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
