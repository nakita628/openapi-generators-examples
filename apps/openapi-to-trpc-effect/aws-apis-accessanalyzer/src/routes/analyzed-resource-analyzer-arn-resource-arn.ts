import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAnalyzedResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const analyzedResourceAnalyzerArnResourceArnRouter = t.router({
  getAnalyzedResourceAnalyzerArnResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerArn: Schema.String.check(
            Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
          ),
          resourceArn: Schema.String.check(Schema.isPattern(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAnalyzedResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
