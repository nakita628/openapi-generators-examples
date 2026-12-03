import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiArticlesMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlogMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlossaryMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQuestionsMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatesMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTopicsMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
