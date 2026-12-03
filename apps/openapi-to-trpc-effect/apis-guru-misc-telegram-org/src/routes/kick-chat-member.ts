import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const kickChatMemberRouter = t.router({
  postKickChatMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description:
              'Unique identifier for the target group or username of the target supergroup or channel (in the format `@channelusername`)',
          }),
          until_date: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Date when the user will be unbanned, unix time. If user is banned for more than 366 days or less than 30 seconds from the current time they are considered to be banned forever',
            }),
          ),
          user_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the target user',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
