import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConnectionName: z
        .intersection(
          ConnectionNameSchema,
          z
            .any()
            .meta({
              description:
                "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
