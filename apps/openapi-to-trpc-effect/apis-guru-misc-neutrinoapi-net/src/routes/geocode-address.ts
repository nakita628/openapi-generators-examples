import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GeocodeAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeAddressRouter = t.router({
  getGeocodeAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(Schema.String),
          'house-number': Schema.optionalKey(Schema.String),
          street: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          county: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          'postal-code': Schema.optionalKey(Schema.String),
          'country-code': Schema.optionalKey(Schema.String),
          'language-code': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          'fuzzy-search': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeocodeAddressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
