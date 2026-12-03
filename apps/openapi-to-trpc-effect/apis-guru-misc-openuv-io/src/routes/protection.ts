import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProtectionResultSchema } from '../components'

const t = initTRPC.create()

export const protectionRouter = t.router({
  getProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lat: Schema.Number.annotate({
            description: 'latitude, from -90.00 to 90.00',
            jsonSchemaExamples: [78.67],
          }),
          lng: Schema.Number.annotate({
            description: 'longitude, from -180.00 to 180.00',
            jsonSchemaExamples: [115.67],
          }),
          from: Schema.Number.annotate({
            description: 'UV Index from value for protection datetime lookup. From 0 to 40.',
            jsonSchemaExamples: [2.5],
          }),
          to: Schema.Number.annotate({
            description: 'UV Index to value for protection datetime lookup. From 0 to 40.',
            jsonSchemaExamples: [3.6],
          }),
          alt: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
              jsonSchemaExamples: [1050],
            }),
          ),
          ozone: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
              jsonSchemaExamples: [304.5],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProtectionResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
