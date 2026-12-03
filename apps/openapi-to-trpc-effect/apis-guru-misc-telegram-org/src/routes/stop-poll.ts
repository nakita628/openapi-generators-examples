import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InlineKeyboardMarkupSchema, PollSchema } from '../components'

const t = initTRPC.create()

export const stopPollRouter = t.router({
  postStopPoll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
          message_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Identifier of the original message with the poll',
          }),
          reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: PollSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
