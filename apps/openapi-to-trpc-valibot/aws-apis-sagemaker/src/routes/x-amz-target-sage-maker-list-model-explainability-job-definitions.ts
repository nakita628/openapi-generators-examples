import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EndpointNameSchema,
  ListModelExplainabilityJobDefinitionsResponseSchema,
  MonitoringJobDefinitionSortKeySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelExplainabilityJobDefinitionsRouter = t.router({
  postXAmzTargetSageMakerListModelExplainabilityJobDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          EndpointName: v.intersect([
            EndpointNameSchema,
            v.pipe(
              v.any(),
              v.description('Name of the endpoint to monitor for model explainability.'),
            ),
          ]),
          SortBy: v.intersect([
            MonitoringJobDefinitionSortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'Whether to sort results by the <code>Name</code> or <code>CreationTime</code> field. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
              ),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filter for model explainability jobs whose name contains a specified string.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model explainability jobs created before a specified time.',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model explainability jobs created after a specified time.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListModelExplainabilityJobDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
