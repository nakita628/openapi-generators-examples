import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getEmojiList = os
  .route({
    method: 'GET',
    path: '/emoji.list',
    tags: ['emoji'],
    description: 'Lists custom emoji for a team.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string() }))
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
