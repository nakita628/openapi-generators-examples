import { os } from '@orpc/server'
import {
  CancelComponentDeploymentInputSchema,
  CancelComponentDeploymentOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720CancelComponentDeployment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CancelComponentDeployment',
    description:
      '<p>Attempts to cancel a component deployment (for a component that is in the <code>IN_PROGRESS</code> deployment status).</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(CancelComponentDeploymentInputSchema)
  .output(CancelComponentDeploymentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
