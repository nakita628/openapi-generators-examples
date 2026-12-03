import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  getInstitutionsInstitutionStringIdArticlesFilterBy: t.procedure
    .input(
      v.object({
        institution_string_id: v.string(),
        resource_id: v.string(),
        filename: v.string(),
      }),
    )
    .output(v.array(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
