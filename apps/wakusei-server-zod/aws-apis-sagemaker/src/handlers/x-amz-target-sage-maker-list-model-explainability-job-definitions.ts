import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EndpointNameSchema,
  ListModelExplainabilityJobDefinitionsResponseSchema,
  MonitoringJobDefinitionSortKeySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListModelExplainabilityJobDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions',
    description: 'Lists model explainability job definitions that satisfy various filters.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      EndpointName: z
        .intersection(
          EndpointNameSchema,
          z
            .any()
            .meta({ description: 'Name of the endpoint to monitor for model explainability.' }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          MonitoringJobDefinitionSortKeySchema,
          z
            .any()
            .meta({
              description:
                'Whether to sort results by the <code>Name</code> or <code>CreationTime</code> field. The default is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description:
                'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          NameContainsSchema,
          z
            .any()
            .meta({
              description:
                'Filter for model explainability jobs whose name contains a specified string.',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only model explainability jobs created before a specified time.',
            }),
        )
        .exactOptional(),
      CreationTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only model explainability jobs created after a specified time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListModelExplainabilityJobDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
