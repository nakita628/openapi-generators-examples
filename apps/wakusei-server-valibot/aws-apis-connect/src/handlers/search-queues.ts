import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
      SearchFilter: v.optional(
        v.pipe(
          v.partial(v.object({ TagFilter: ControlPlaneTagFilterSchema })),
          v.description('Filters to be applied to search results.'),
        ),
      ),
      SearchCriteria: v.optional(
        v.pipe(
          v.partial(
            v.object({
              OrConditions: v.intersect([
                QueueSearchConditionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditions which would be applied together with an OR condition.',
                  ),
                ),
              ]),
              AndConditions: v.intersect([
                QueueSearchConditionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditions which would be applied together with an AND condition.',
                  ),
                ),
              ]),
              StringCondition: StringConditionSchema,
              QueueTypeCondition: v.intersect([
                SearchableQueueTypeSchema,
                v.pipe(v.any(), v.description('The type of queue.')),
              ]),
            }),
          ),
          v.description(
            '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          ),
        ),
      ),
    }),
  )
  .output(SearchQueuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
