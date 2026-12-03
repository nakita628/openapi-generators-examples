import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  getInstitutionsInstitutionStringIdArticlesFilterBy: t.procedure
    .input(
      z.object({
        institution_string_id: z.string(),
        resource_id: z.string(),
        filename: z.string(),
      }),
    )
    .output(z.array(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
