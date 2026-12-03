import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiArticlesMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlogMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlossaryMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQuestionsMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatesMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTopicsMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
