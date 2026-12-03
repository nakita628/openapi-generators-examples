import { os } from '@orpc/server'
import {
  DeleteEnvironmentAccountConnectionInputSchema,
  DeleteEnvironmentAccountConnectionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection',
    description:
      '<p>In an environment account, delete an environment account connection.</p> <p>After you delete an environment account connection that’s in use by an Proton environment, Proton <i>can’t</i> manage the environment infrastructure resources until a new environment account connection is accepted for the environment account and associated environment. You\'re responsible for cleaning up provisioned resources that remain without an environment connection.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteEnvironmentAccountConnectionInputSchema)
  .output(DeleteEnvironmentAccountConnectionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
