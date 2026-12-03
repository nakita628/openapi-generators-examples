import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EntityIdSchema,
  ListReviewableHITsResponseSchema,
  ReviewableHITStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        HITTypeId: z
          .intersection(
            EntityIdSchema,
            z
              .any()
              .meta({
                description:
                  ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
              }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            ReviewableHITStatusSchema,
            z
              .any()
              .meta({
                description:
                  ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReviewableHITsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
