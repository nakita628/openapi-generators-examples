import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const offersRouter = t.router({
  getOffersLoungesLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location: Schema.String,
          cabinClass: Schema.optionalKey(Schema.String),
          tierCode: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flightNumber: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          date: Schema.String,
          cabinClass: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
