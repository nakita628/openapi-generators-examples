import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRealtimeContactAnalysisSegmentsResponseSchema } from '../components'

const t = initTRPC.create()

export const realtimeContactAnalysisRouter = t.router({
  postRealtimeContactAnalysisAnalysisSegments: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InstanceId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The identifier of the Amazon Connect instance.'),
        ),
        ContactId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The identifier of the contact.'),
        ),
      }),
    )
    .output(ListRealtimeContactAnalysisSegmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
