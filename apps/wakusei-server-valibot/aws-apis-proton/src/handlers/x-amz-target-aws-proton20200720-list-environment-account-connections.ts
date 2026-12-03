import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      environmentName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The environment name that's associated with each listed environment account connection.",
            ),
          ),
        ]),
      ),
      requestedBy: v.intersect([
        EnvironmentAccountConnectionRequesterAccountTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
          ),
        ),
      ]),
      statuses: v.optional(
        v.intersect([
          EnvironmentAccountConnectionStatusListSchema,
          v.pipe(
            v.any(),
            v.description('The status details for each listed environment account connection.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListEnvironmentAccountConnectionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
