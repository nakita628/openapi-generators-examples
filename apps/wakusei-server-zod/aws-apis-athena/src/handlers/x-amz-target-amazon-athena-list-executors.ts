import { os } from '@orpc/server'
import * as z from 'zod'
import { ExecutorStateSchema, ListExecutorsResponseSchema, SessionIdSchema } from '../components'

export const postXAmzTargetAmazonAthenaListExecutors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListExecutors',
    description:
      'Lists, in descending order, the executors that joined a session. Newer executors are listed first; older executors are listed later. The result can be optionally filtered by state.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SessionId: z.intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' })),
      ExecutorStateFilter: z
        .intersection(
          ExecutorStateSchema,
          z
            .any()
            .meta({
              description:
                '<p>A filter for a specific executor state. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListExecutorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
