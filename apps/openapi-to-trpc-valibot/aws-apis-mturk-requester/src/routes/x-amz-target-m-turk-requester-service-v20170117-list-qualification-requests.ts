import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntityIdSchema, ListQualificationRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequests: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          QualificationTypeId: v.intersect([
            EntityIdSchema,
            v.pipe(v.any(), v.description('The ID of the QualificationType.')),
          ]),
        }),
      ),
    )
    .output(ListQualificationRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
