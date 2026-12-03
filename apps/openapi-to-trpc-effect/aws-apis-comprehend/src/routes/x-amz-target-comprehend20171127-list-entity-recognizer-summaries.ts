import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEntityRecognizerSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEntityRecognizerSummariesRouter = t.router({
  postXAmzTargetComprehend20171127ListEntityRecognizerSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEntityRecognizerSummariesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
