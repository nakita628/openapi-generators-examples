import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { StatusCallSchema, VerifyNameSchema, VerifyPhoneSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1StatusCall: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(StatusCallSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusSku: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(StatusCallSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifyPhone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          locking_period: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(24))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyPhoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifySku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          locking_period: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(24))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyPhoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
