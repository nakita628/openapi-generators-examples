import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IndexIdSchema, ListFaqsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListFaqsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListFaqs: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        IndexId: v.intersect([
          IndexIdSchema,
          v.pipe(v.any(), v.description('The index that contains the FAQ lists.')),
        ]),
      }),
    )
    .output(ListFaqsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
