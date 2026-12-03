import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EndpointNameSchema,
  ListModelQualityJobDefinitionsResponseSchema,
  MonitoringJobDefinitionSortKeySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelQualityJobDefinitionsRouter = t.router({
  postXAmzTargetSageMakerListModelQualityJobDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          EndpointName: v.intersect([
            EndpointNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model quality monitoring job definitions that are associated with the specified endpoint.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            MonitoringJobDefinitionSortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'The field to sort results by. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order for results. The default is <code>Descending</code>.'),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the transform job name. This filter returns only model quality monitoring job definitions whose name contains the specified string.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model quality monitoring job definitions created before the specified time.',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model quality monitoring job definitions created after the specified time.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListModelQualityJobDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
