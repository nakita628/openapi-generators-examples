import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const meteringRouter = t.router({
  getMeteringReading: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '1.8.0': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Reading as provided as input in Wh',
            }),
          ),
          '1.8.1': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
            }),
          ),
          '1.8.2': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
            }),
          ),
          _processingTime: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Time this reading got imported into consensus (e.q. signed timestamp).',
            }),
          ),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Stromkonto/Metering address allocated (this is not the MELOID!)',
            }),
          ),
          co2_g_oekostrom: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
            }),
          ),
          co2_g_standard: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'CO2 Emission of metered energy in a standard mix',
            }),
          ),
          credits: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
            }),
          ),
          timeStamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'API Consensus time this reading was fully received',
            }),
          ),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Time to Live for this reader. If no update is provided it gets decommissioned.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteringReading: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '1.8.0': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Meter Reading (prefered in Wh)',
            }),
          ),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Stromkonto account (address) associated with this metering.',
            }),
          ),
          energy: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Alias for 1.8.0' }),
          ),
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Alias for 1.8.0' }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zipcode (Postleitzahl) of metered location' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '1.8.0': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Reading as provided as input in Wh',
            }),
          ),
          '1.8.1': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
            }),
          ),
          '1.8.2': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
            }),
          ),
          _processingTime: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Time this reading got imported into consensus (e.q. signed timestamp).',
            }),
          ),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Stromkonto/Metering address allocated (this is not the MELOID!)',
            }),
          ),
          co2_g_oekostrom: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
            }),
          ),
          co2_g_standard: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'CO2 Emission of metered energy in a standard mix',
            }),
          ),
          timeStamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'API Consensus time this reading was fully received',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
