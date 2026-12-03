import { os } from '@orpc/server'
import {
  NotifyResourceDeploymentStatusChangeInputSchema,
  NotifyResourceDeploymentStatusChangeOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChange = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange',
    description:
      '<p>Notify Proton of status changes to a provisioned resource when you use self-managed provisioning.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(NotifyResourceDeploymentStatusChangeInputSchema)
  .output(NotifyResourceDeploymentStatusChangeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
