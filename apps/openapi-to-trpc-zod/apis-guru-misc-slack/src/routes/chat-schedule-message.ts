import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z
        .strictObject({
          channel: DefsChannelSchema,
          message: z.strictObject({
            bot_id: DefsBotIdSchema,
            bot_profile: ObjsBotProfileSchema.exactOptional(),
            team: DefsTeamSchema,
            text: z.string(),
            type: z.string(),
            user: DefsUserIdSchema,
            username: z.string().exactOptional(),
          }),
          ok: DefsOkTrueSchema,
          post_at: z.int(),
          scheduled_message_id: z.string().regex(/^[Q][A-Z0-9]{8,}$/),
        })
        .meta({ description: 'Schema for successful response of chat.scheduleMessage method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
