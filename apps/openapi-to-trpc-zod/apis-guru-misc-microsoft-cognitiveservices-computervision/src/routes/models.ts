import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DomainModelResultsSchema, ListModelsResultSchema } from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure.output(ListModelsResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postModelsModelAnalyze: t.procedure
    .input(
      z.object({
        model: z.string(),
        language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
        url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
      }),
    )
    .output(DomainModelResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
