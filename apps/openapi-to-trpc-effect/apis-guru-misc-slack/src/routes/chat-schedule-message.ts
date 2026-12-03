import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            channel: DefsChannelSchema,
            message: Schema.StructWithRest(
              Schema.Struct({
                bot_id: DefsBotIdSchema,
                bot_profile: Schema.optionalKey(ObjsBotProfileSchema),
                team: DefsTeamSchema,
                text: Schema.String,
                type: Schema.String,
                user: DefsUserIdSchema,
                username: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['bot_id', 'bot_profile', 'team', 'text', 'type', 'user', 'username'].includes(
                    key,
                  ),
                ),
              ),
            ),
            ok: DefsOkTrueSchema,
            post_at: Schema.Number.check(Schema.isInt()),
            scheduled_message_id: Schema.String.check(Schema.isPattern(/^[Q][A-Z0-9]{8,}$/)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['channel', 'message', 'ok', 'post_at', 'scheduled_message_id'].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Schema for successful response of chat.scheduleMessage method',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
