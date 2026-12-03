import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const queryJsonRouter = t.router({
  getQueryJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.String),
          longitude: Schema.optionalKey(Schema.String),
          elevation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sw: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          date_range: Schema.optionalKey(Schema.String),
          facets: Schema.Literals([0, 1]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ results: Schema.optionalKey(Schema.Array(EventSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
