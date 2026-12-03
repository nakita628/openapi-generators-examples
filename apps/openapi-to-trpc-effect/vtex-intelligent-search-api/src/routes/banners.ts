import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BannersSchema } from '../components'

const t = initTRPC.create()

export const bannersRouter = t.router({
  getBannersFacets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          facets: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed('/')),
          ),
          locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BannersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
