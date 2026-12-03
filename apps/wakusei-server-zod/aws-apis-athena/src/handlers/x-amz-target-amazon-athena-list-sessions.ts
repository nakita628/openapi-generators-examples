import { os } from '@orpc/server'
import * as z from 'zod'
import { ListSessionsResponseSchema, SessionStateSchema, WorkGroupNameSchema } from '../components'

export const postXAmzTargetAmazonAthenaListSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListSessions',
    description:
      'Lists the sessions in a workgroup that are in an active state like <code>CREATING</code>, <code>CREATED</code>, <code>IDLE</code>, or <code>BUSY</code>. Newer sessions are listed first; older sessions are listed later.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      WorkGroup: z.intersection(
        WorkGroupNameSchema,
        z.any().meta({ description: 'The workgroup to which the session belongs.' }),
      ),
      StateFilter: z
        .intersection(
          SessionStateSchema,
          z
            .any()
            .meta({
              description:
                '<p>A filter for a specific session state. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
