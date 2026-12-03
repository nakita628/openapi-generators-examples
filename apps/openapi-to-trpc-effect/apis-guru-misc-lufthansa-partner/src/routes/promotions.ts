import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const promotionsRouter = t.router({
  getPromotionsPriceoffersFlightsOndOriginDestination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.String,
          destination: Schema.String,
          departureDate: Schema.String,
          returnDate: Schema.String,
          service: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('amadeusBestPrice')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
