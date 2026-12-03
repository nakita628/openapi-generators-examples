import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DomainModelResultsSchema, ListModelsResultSchema } from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure.output(ListModelsResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postModelsModelAnalyze: t.procedure
    .input(
      v.object({
        model: v.string(),
        language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en'),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    )
    .output(DomainModelResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
