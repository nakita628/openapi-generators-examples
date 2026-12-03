import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EntityIdSchema,
  ListReviewableHITsResponseSchema,
  ReviewableHITStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          HITTypeId: v.intersect([
            EntityIdSchema,
            v.pipe(
              v.any(),
              v.description(
                ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
              ),
            ),
          ]),
          Status: v.intersect([
            ReviewableHITStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListReviewableHITsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
