import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const deleteWebhookRouter = t.router({
  postDeleteWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          drop_pending_updates: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Pass *True* to drop all pending updates' }),
          ),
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
