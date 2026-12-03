import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EndpointNameSchema,
  ListModelQualityJobDefinitionsResponseSchema,
  MonitoringJobDefinitionSortKeySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListModelQualityJobDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
    description: 'Gets a list of model quality monitoring job definitions in your account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      EndpointName: v.optional(
        v.intersect([
          EndpointNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only model quality monitoring job definitions that are associated with the specified endpoint.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          MonitoringJobDefinitionSortKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The field to sort results by. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Descending</code>.'),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the transform job name. This filter returns only model quality monitoring job definitions whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only model quality monitoring job definitions created before the specified time.',
            ),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only model quality monitoring job definitions created after the specified time.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListModelQualityJobDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
