import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.Literal('read') })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hooks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                created: Schema.optionalKey(Schema.String),
                event_type: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                request_method: Schema.optionalKey(Schema.String),
                target_url: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['subscribe', 'unsubscribe']),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          target_url: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.Literals(['all', 'sms_mo', 'dlr', 'voice_status'])),
          request_method: Schema.Literals(['POST', 'JSON', 'GET']).pipe(
            Schema.withDecodingDefault(Effect.succeed('POST')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
