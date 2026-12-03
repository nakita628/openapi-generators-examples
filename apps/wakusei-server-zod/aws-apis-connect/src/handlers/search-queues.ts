import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ControlPlaneTagFilterSchema,
  QueueSearchConditionListSchema,
  SearchQueuesResponseSchema,
  SearchableQueueTypeSchema,
  StringConditionSchema,
} from '../components'

export const postSearchQueues = os
  .route({
    method: 'POST',
    path: '/search-queues',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches queues in an Amazon Connect instance, with optional filtering.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceId: z
        .string()
        .min(1)
        .max(100)
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
      SearchFilter: z
        .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
        .meta({ description: 'Filters to be applied to search results.' })
        .exactOptional(),
      SearchCriteria: z
        .object({
          OrConditions: z
            .intersection(
              QueueSearchConditionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditions which would be applied together with an OR condition.',
                }),
            )
            .exactOptional(),
          AndConditions: z
            .intersection(
              QueueSearchConditionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditions which would be applied together with an AND condition.',
                }),
            )
            .exactOptional(),
          StringCondition: StringConditionSchema.exactOptional(),
          QueueTypeCondition: z
            .intersection(
              SearchableQueueTypeSchema,
              z.any().meta({ description: 'The type of queue.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
        })
        .exactOptional(),
    }),
  )
  .output(SearchQueuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
