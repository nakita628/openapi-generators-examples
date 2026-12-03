import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  getInstitutionsInstitutionStringIdArticlesFilterBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          institution_string_id: Schema.String,
          resource_id: Schema.String,
          filename: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
