import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postChatUnfurl = os
  .route({
    method: 'POST',
    path: '/chat.unfurl',
    tags: ['chat'],
    description: 'Provide custom unfurl behavior for user-posted URLs',
    successDescription: 'Typical, minimal success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from chat.unfurl method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
