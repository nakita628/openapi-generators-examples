import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetAnalyzedResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const analyzedResourceAnalyzerArnResourceArnRouter = t.router({
  getAnalyzedResourceAnalyzerArnResourceArn: t.procedure
    .input(
      z.object({
        analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        resourceArn: z.string().regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
      }),
    )
    .output(GetAnalyzedResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
