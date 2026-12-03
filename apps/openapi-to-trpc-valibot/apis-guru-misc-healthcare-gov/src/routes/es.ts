import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const esRouter = t.router({
  getEsBlogPageNameMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsGlossaryPageNameMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsQuestionPageNameMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsPageNameMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsStateNameMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json'), stateName: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
