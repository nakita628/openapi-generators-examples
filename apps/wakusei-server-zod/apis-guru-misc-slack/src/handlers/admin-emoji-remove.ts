import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postAdminEmojiRemove = os
  .route({
    method: 'POST',
    path: '/admin.emoji.remove',
    tags: ['admin.emoji', 'admin'],
    description: 'Remove an emoji across an Enterprise Grid organization',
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
