import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListSessionsResponseSchema,
  OrchestrationNameStringSchema,
  TagsMapSchema,
} from '../components'

export const postXAmzTargetAWSGlueListSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListSessions',
    description: 'Retrieve a list of sessions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Tags?': type(TagsMapSchema).and(type('unknown').describe('Tags belonging to the session. ')),
      'RequestOrigin?': type(OrchestrationNameStringSchema).and(
        type('unknown').describe('The origin of the request. '),
      ),
    }),
  )
  .output(ListSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
