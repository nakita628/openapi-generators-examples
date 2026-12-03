import { os } from '@orpc/server'
import {
  GetEnvironmentAccountConnectionInputSchema,
  GetEnvironmentAccountConnectionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720GetEnvironmentAccountConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection',
    description:
      '<p>In an environment account, get the detailed data for an environment account connection.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GetEnvironmentAccountConnectionInputSchema)
  .output(GetEnvironmentAccountConnectionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
