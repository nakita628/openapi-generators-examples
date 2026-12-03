import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(v.any(), v.description('Tags belonging to the session. ')),
        ]),
      ),
      RequestOrigin: v.optional(
        v.intersect([
          OrchestrationNameStringSchema,
          v.pipe(v.any(), v.description('The origin of the request. ')),
        ]),
      ),
    }),
  )
  .output(ListSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
