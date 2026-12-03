import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  EntityIdSchema,
  ListReviewPolicyResultsForHITResponseSchema,
  ReviewPolicyLevelListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITRouter = t.router(
  {
    postXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHIT: t.procedure
      .input(
        v.object({
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          HITId: v.intersect([
            EntityIdSchema,
            v.pipe(
              v.any(),
              v.description('The unique identifier of the HIT to retrieve review results for.'),
            ),
          ]),
          PolicyLevels: v.optional(
            v.intersect([
              ReviewPolicyLevelListSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
                ),
              ),
            ]),
          ),
          RetrieveActions: v.optional(
            v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
                ),
              ),
            ]),
          ),
          RetrieveResults: v.optional(
            v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
                ),
              ),
            ]),
          ),
        }),
      )
      .output(ListReviewPolicyResultsForHITResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
