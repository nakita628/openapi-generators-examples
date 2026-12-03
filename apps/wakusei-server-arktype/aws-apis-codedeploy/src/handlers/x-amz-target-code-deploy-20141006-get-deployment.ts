import { os } from '@orpc/server'
import { GetDeploymentInputSchema, GetDeploymentOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006GetDeployment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeployment',
    description:
      '<p>Gets information about a deployment.</p> <note> <p> The <code>content</code> property of the <code>appSpecContent</code> object in the returned revision is always null. Use <code>GetApplicationRevision</code> and the <code>sha256</code> property of the returned <code>appSpecContent</code> object to get the content of the deployment’s AppSpec file. </p> </note>',
    successDescription: 'Success',
  })
  .input(GetDeploymentInputSchema)
  .output(GetDeploymentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
