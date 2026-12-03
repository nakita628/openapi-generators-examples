import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getEmojiList = os
  .route({
    method: 'GET',
    path: '/emoji.list',
    tags: ['emoji'],
    description: 'Lists custom emoji for a team.',
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.string() }))
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
