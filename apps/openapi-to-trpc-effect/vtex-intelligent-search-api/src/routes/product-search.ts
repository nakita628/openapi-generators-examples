import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ProductSearchSchema } from '../components'

const t = initTRPC.create()

export const productSearchRouter = t.router({
  getProductSearchFacets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facets: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('/')),
          ),
          query: Schema.optionalKey(Schema.String),
          simulationBehavior: Schema.NullOr(Schema.Literals(['default', 'skip', 'only1P'])).pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ),
          count: Schema.NullOr(Schema.Number).pipe(Schema.withDecodingDefault(Effect.succeed(24))),
          page: Schema.NullOr(Schema.Number).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          sort: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'price:desc',
                'price:asc',
                'orders:desc',
                'name:desc',
                'name:asc',
                'release:desc',
                'discount:desc',
              ]),
            ),
          ),
          locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
          hideUnavailableItems: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
