import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'environmentName?': type(ResourceNameSchema).and(
        type('unknown').describe(
          "The environment name that's associated with each listed environment account connection.",
        ),
      ),
      requestedBy: type(EnvironmentAccountConnectionRequesterAccountTypeSchema).and(
        type('unknown').describe(
          'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
        ),
      ),
      'statuses?': type(EnvironmentAccountConnectionStatusListSchema).and(
        type('unknown').describe(
          'The status details for each listed environment account connection.',
        ),
      ),
    }),
  )
  .output(ListEnvironmentAccountConnectionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
