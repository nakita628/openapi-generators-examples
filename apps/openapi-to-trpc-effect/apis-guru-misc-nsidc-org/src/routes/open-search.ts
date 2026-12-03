import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const OpenSearchRouter = t.router({
  getOpenSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerms: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          startIndex: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          spatial: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('-180.0,-90.0,180.0,90.0')),
          ),
          sortKeys: Schema.Literals([
            'score,,desc',
            'spatial_area,,asc',
            'spatial_area,,desc',
            'temporal_duration,,asc',
            'temporal_duration,,desc',
            'updated,,desc',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('score,,desc'))),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          facetFilters: Schema.optionalKey(Schema.String),
          source: Schema.Literals(['NSIDC', 'ADE']).pipe(
            Schema.withDecodingDefault(Effect.succeed('NSIDC')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
