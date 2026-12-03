import { os } from '@orpc/server'
import {
  RejectEnvironmentAccountConnectionInputSchema,
  RejectEnvironmentAccountConnectionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720RejectEnvironmentAccountConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection',
    description:
      '<p>In a management account, reject an environment account connection from another environment account.</p> <p>After you reject an environment account connection request, you <i>can\'t</i> accept or use the rejected environment account connection.</p> <p>You <i>can’t</i> reject an environment account connection that\'s connected to an environment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(RejectEnvironmentAccountConnectionInputSchema)
  .output(RejectEnvironmentAccountConnectionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
