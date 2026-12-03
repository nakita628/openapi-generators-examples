import { os } from '@orpc/server'
import {
  UpdateEnvironmentAccountConnectionInputSchema,
  UpdateEnvironmentAccountConnectionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection',
    description:
      '<p>In an environment account, update an environment account connection to use a new IAM role.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateEnvironmentAccountConnectionInputSchema)
  .output(UpdateEnvironmentAccountConnectionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
