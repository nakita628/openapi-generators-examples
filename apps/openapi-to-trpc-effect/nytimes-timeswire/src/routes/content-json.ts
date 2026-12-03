import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const contentJsonRouter = t.router({
  getContentJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          results: Schema.optionalKey(Schema.Array(ArticleSchema)),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
