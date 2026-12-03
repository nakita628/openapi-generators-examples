import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ExperimentEntityNameSchema,
  ListTrialComponentsResponseSchema,
  SortOrderSchema,
  SortTrialComponentsBySchema,
  String256Schema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTrialComponentsRouter = t.router({
  postXAmzTargetSageMakerListTrialComponents: t.procedure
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
                "A filter that returns only components that are part of the specified experiment. If you specify <code>ExperimentName</code>, you can't filter by <code>SourceArn</code> or <code>TrialName</code>.",
              ),
            ),
          ]),
          TrialName: v.intersect([
            ExperimentEntityNameSchema,
            v.pipe(
              v.any(),
              v.description(
                "A filter that returns only components that are part of the specified trial. If you specify <code>TrialName</code>, you can't filter by <code>ExperimentName</code> or <code>SourceArn</code>.",
              ),
            ),
          ]),
          SourceArn: v.intersect([
            String256Schema,
            v.pipe(
              v.any(),
              v.description(
                "A filter that returns only components that have the specified source Amazon Resource Name (ARN). If you specify <code>SourceArn</code>, you can't filter by <code>ExperimentName</code> or <code>TrialName</code>.",
              ),
            ),
          ]),
          CreatedAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only components created after the specified time.',
              ),
            ),
          ]),
          CreatedBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only components created before the specified time.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SortTrialComponentsBySchema,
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
    .output(ListTrialComponentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
