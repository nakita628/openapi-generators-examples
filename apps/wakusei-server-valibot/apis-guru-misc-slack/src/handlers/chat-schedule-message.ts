import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DefsBotIdSchema,
  DefsChannelSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
  ObjsBotProfileSchema,
} from '../components'

export const postChatScheduleMessage = os
  .route({
    method: 'POST',
    path: '/chat.scheduleMessage',
    tags: ['chat'],
    description: 'Schedules a message to be sent to a channel.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({
        channel: DefsChannelSchema,
        message: v.strictObject({
          bot_id: DefsBotIdSchema,
          bot_profile: v.optional(ObjsBotProfileSchema),
          team: DefsTeamSchema,
          text: v.string(),
          type: v.string(),
          user: DefsUserIdSchema,
          username: v.optional(v.string()),
        }),
        ok: DefsOkTrueSchema,
        post_at: v.pipe(v.number(), v.integer()),
        scheduled_message_id: v.pipe(v.string(), v.regex(/^[Q][A-Z0-9]{8,}$/)),
      }),
      v.description('Schema for successful response of chat.scheduleMessage method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
