import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FacetsSchema } from '../components'

const t = initTRPC.create()

export const facetsRouter = t.router({
  getFacetsFacets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facets: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('/')),
          ),
          query: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
          hideUnavailableItems: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FacetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
