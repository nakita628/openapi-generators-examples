import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          HITId: z.intersection(
            EntityIdSchema,
            z
              .any()
              .meta({
                description: 'The unique identifier of the HIT to retrieve review results for.',
              }),
          ),
          PolicyLevels: z
            .intersection(
              ReviewPolicyLevelListSchema,
              z
                .any()
                .meta({
                  description:
                    ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
                }),
            )
            .exactOptional(),
          RetrieveActions: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
                }),
            )
            .exactOptional(),
          RetrieveResults: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(ListReviewPolicyResultsForHITResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
