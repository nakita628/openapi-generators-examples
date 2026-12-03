import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GeocodeReverseResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeReverseRouter = t.router({
  getGeocodeReverse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.String,
          longitude: Schema.String,
          'language-code': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          zoom: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('address'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeocodeReverseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
