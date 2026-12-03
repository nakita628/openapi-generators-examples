import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ClickModelPgSchema, ClicksFilterModelSchema, GetClicksModelSchema } from '../components'

const t = initTRPC.create()

export const clicksRouter = t.router({
  getClicks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continueFrom: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetClicksModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClicksPg: t.procedure
    .input(Schema.toStandardSchemaV1(ClicksFilterModelSchema))
    .output(Schema.toStandardSchemaV1(ClickModelPgSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
