import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from chat.unfurl method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
