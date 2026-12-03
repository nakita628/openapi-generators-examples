import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const smsRouter = t.router({
  postSms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String,
          to: Schema.String,
          from: Schema.optionalKey(Schema.String),
          foreign_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Z|a-z|0-9|.|\-|_|@]+/)),
          ),
          label: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Z|a-z|0-9|.|\-|_|@]+/)),
          ),
          udh: Schema.optionalKey(Schema.String),
          delay: Schema.optionalKey(Schema.String),
          debug: Schema.Literals([1, 0]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          no_reload: Schema.Literals([1, 0]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          unicode: Schema.Literals([1, 0]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          flash: Schema.Literals([1, 0]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          utf8: Schema.Literals([1, 0]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          details: Schema.Literals([1, 0]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          return_msg_id: Schema.Literals([1, 0]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          json: Schema.Literals([1, 0]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          performance_tracking: Schema.Literals([1, 0]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balance: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          debug: Schema.optionalKey(Schema.String),
          messages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                encoding: Schema.optionalKey(Schema.String),
                error: Schema.optionalKey(Schema.String),
                error_text: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                messages: Schema.optionalKey(Schema.Array(Schema.String)),
                parts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                recipient: Schema.optionalKey(Schema.String),
                sender: Schema.optionalKey(Schema.String),
                success: Schema.optionalKey(Schema.Boolean),
                text: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          sms_type: Schema.optionalKey(Schema.Literals(['economy', 'direct'])),
          success: Schema.optionalKey(Schema.String),
          total_price: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
