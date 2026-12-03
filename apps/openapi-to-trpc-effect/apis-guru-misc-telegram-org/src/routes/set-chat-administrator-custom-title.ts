import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const setChatAdministratorCustomTitleRouter = t.router({
  postSetChatAdministratorCustomTitle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description:
              'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          }),
          custom_title: Schema.String.annotate({
            description:
              'New custom title for the administrator; 0-16 characters, emoji are not allowed',
          }),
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
