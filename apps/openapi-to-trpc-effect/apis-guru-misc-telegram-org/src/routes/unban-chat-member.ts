import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const unbanChatMemberRouter = t.router({
  postUnbanChatMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description:
              'Unique identifier for the target group or username of the target supergroup or channel (in the format `@username`)',
          }),
          only_if_banned: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Do nothing if the user is not banned' }),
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
