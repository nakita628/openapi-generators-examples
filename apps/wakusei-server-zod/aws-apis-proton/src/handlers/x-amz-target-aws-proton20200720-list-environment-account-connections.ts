import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EnvironmentAccountConnectionRequesterAccountTypeSchema,
  EnvironmentAccountConnectionStatusListSchema,
  ListEnvironmentAccountConnectionsOutputSchema,
  ResourceNameSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentAccountConnections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections',
    description:
      '<p>View a list of environment account connections.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      environmentName: z
        .intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description:
                "The environment name that's associated with each listed environment account connection.",
            }),
        )
        .exactOptional(),
      requestedBy: z.intersection(
        EnvironmentAccountConnectionRequesterAccountTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
          }),
      ),
      statuses: z
        .intersection(
          EnvironmentAccountConnectionStatusListSchema,
          z
            .any()
            .meta({
              description: 'The status details for each listed environment account connection.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListEnvironmentAccountConnectionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
