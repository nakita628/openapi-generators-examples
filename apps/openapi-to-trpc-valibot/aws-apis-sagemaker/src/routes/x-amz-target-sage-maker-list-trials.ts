import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ExperimentEntityNameSchema,
  ListTrialsResponseSchema,
  SortOrderSchema,
  SortTrialsBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTrialsRouter = t.router({
  postXAmzTargetSageMakerListTrials: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ExperimentName: v.intersect([
            ExperimentEntityNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only trials that are part of the specified experiment.',
              ),
            ),
          ]),
          TrialComponentName: v.intersect([
            ExperimentEntityNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only trials that are associated with the specified trial component.',
              ),
            ),
          ]),
          CreatedAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only trials created after the specified time.'),
            ),
          ]),
          CreatedBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only trials created before the specified time.'),
            ),
          ]),
          SortBy: v.intersect([
            SortTrialsBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The property used to sort results. The default value is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order. The default value is <code>Descending</code>.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListTrialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
