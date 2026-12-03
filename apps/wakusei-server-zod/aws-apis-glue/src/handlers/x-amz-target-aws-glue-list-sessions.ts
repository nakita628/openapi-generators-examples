import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Tags: z
        .intersection(
          TagsMapSchema,
          z.any().meta({ description: 'Tags belonging to the session. ' }),
        )
        .exactOptional(),
      RequestOrigin: z
        .intersection(
          OrchestrationNameStringSchema,
          z.any().meta({ description: 'The origin of the request. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
