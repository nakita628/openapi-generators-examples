import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      channel: DefsChannelSchema,
      message: type({
        bot_id: DefsBotIdSchema,
        'bot_profile?': ObjsBotProfileSchema,
        team: DefsTeamSchema,
        text: 'string',
        type: 'string',
        user: DefsUserIdSchema,
        'username?': 'string',
        '+': 'reject',
      }),
      ok: DefsOkTrueSchema,
      post_at: 'number.integer',
      scheduled_message_id: type('string').and(/^[Q][A-Z0-9]{8,}$/),
      '+': 'reject',
    }).describe('Schema for successful response of chat.scheduleMessage method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
