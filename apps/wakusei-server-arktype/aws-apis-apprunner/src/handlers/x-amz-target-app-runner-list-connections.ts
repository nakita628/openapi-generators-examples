import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConnectionNameSchema, ListConnectionsResponseSchema } from '../components'

export const postXAmzTargetAppRunnerListConnections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ListConnections',
    description:
      'Returns a list of App Runner connections that are associated with your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ConnectionName?': type(ConnectionNameSchema).and(
        type('unknown').describe(
          "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
        ),
      ),
    }),
  )
  .output(ListConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
