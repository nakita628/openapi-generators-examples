import { os } from '@orpc/server'
import { UpdateComponentInputSchema, UpdateComponentOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720UpdateComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateComponent',
    description:
      '<p>Update a component.</p> <p>There are a few modes for updating a component. The <code>deploymentType</code> field defines the mode.</p> <note> <p>You can\'t update a component while its deployment status, or the deployment status of a service instance attached to it, is <code>IN_PROGRESS</code>.</p> </note> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateComponentInputSchema)
  .output(UpdateComponentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
