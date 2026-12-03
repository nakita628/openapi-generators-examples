import { os } from '@orpc/server'
import { UpdateServiceInstanceInputSchema, UpdateServiceInstanceOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720UpdateServiceInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceInstance',
    description:
      '<p>Update a service instance.</p> <p>There are a few modes for updating a service instance. The <code>deploymentType</code> field defines the mode.</p> <note> <p>You can\'t update a service instance while its deployment status, or the deployment status of a component attached to it, is <code>IN_PROGRESS</code>.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateServiceInstanceInputSchema)
  .output(UpdateServiceInstanceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
