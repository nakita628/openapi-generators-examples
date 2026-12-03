import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const esRouter = t.router({
  getEsBlogPageNameMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsGlossaryPageNameMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsQuestionPageNameMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsPageNameMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsStateNameMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
