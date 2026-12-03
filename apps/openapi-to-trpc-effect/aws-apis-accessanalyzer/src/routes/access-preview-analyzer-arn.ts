import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAccessPreviewsResponseSchema } from '../components'

const t = initTRPC.create()

export const accessPreviewAnalyzerArnRouter = t.router({
  getAccessPreviewAnalyzerArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerArn: Schema.String.check(
            Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAccessPreviewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
