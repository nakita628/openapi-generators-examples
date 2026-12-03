import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnalyzeLocationResponseSchema, LocationInputSchema } from '../components'

const t = initTRPC.create()

export const analyzeLocationRouter = t.router({
  postAnalyzeLocation: t.procedure
    .input(z.object({ catalogFileName: z.string().exactOptional(), location: LocationInputSchema }))
    .output(AnalyzeLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
