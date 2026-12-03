import { os } from '@orpc/server'
import {
  AcceptEnvironmentAccountConnectionInputSchema,
  AcceptEnvironmentAccountConnectionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection',
    description:
      '<p>In a management account, an environment account connection request is accepted. When the environment account connection request is accepted, Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(AcceptEnvironmentAccountConnectionInputSchema)
  .output(AcceptEnvironmentAccountConnectionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
