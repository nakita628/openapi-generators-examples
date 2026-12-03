import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetAnalyzedResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const analyzedResourceAnalyzerArnResourceArnRouter = t.router({
  getAnalyzedResourceAnalyzerArnResourceArn: t.procedure
    .input(
      v.object({
        analyzerArn: v.pipe(
          v.string(),
          v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        ),
        resourceArn: v.pipe(v.string(), v.regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
      }),
    )
    .output(GetAnalyzedResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
