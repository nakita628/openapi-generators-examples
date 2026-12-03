import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const getArrivalsAndDeparturesByCRSRouter = t.router({
  getGetArrivalsAndDeparturesByCRSCRS: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CRS: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 3, {
              expected: 'a string of 3 characters',
            }),
          ),
          apiKey: Schema.String,
          numServices: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          timeOffset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-239),
            Schema.isLessThanOrEqualTo(119),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeWindow: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(120)),
          ),
          serviceDetails: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          filterStation: Schema.optionalKey(Schema.String),
          filterType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
