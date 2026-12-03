import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      'SearchFilter?': type({ 'TagFilter?': ControlPlaneTagFilterSchema }).describe(
        'Filters to be applied to search results.',
      ),
      'SearchCriteria?': type({
        'OrConditions?': type(QueueSearchConditionListSchema).and(
          type('unknown').describe(
            'A list of conditions which would be applied together with an OR condition.',
          ),
        ),
        'AndConditions?': type(QueueSearchConditionListSchema).and(
          type('unknown').describe(
            'A list of conditions which would be applied together with an AND condition.',
          ),
        ),
        'StringCondition?': StringConditionSchema,
        'QueueTypeCondition?': type(SearchableQueueTypeSchema).and(
          type('unknown').describe('The type of queue.'),
        ),
      }).describe(
        '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      ),
    }),
  )
  .output(SearchQueuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
