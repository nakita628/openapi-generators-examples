import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DefsBotIdSchema,
  DefsChannelSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
  ObjsBotProfileSchema,
} from '../components'

const t = initTRPC.create()

export const chatScheduleMessageRouter = t.router({
  postChatScheduleMessage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
