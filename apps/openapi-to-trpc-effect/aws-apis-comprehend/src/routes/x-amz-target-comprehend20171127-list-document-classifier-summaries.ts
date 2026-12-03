import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDocumentClassifierSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDocumentClassifierSummariesRouter = t.router({
  postXAmzTargetComprehend20171127ListDocumentClassifierSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDocumentClassifierSummariesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
