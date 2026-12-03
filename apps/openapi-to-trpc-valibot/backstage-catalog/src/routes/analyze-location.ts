import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AnalyzeLocationResponseSchema, LocationInputSchema } from '../components'

const t = initTRPC.create()

export const analyzeLocationRouter = t.router({
  postAnalyzeLocation: t.procedure
    .input(v.object({ catalogFileName: v.optional(v.string()), location: LocationInputSchema }))
    .output(AnalyzeLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
