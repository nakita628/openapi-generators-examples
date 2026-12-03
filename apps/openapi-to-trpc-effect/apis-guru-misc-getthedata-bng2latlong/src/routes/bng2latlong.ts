import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const bng2latlongRouter = t.router({
  getBng2latlongEastingNorthing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          easting: Schema.Number.check(Schema.isInt()),
          northing: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          easting: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [326897] }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
              ],
            }),
          ),
          latitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [55.95271] })),
          longitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [-3.17227] })),
          northing: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [673919] }),
          ),
          status: Schema.optionalKey(Schema.Literals(['ok', 'error'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
