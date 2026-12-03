import { os } from '@orpc/server'
import { DeleteServiceInputSchema, DeleteServiceOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720DeleteService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteService',
    description:
      '<p>Delete a service, with its instances and pipeline.</p> <note> <p>You can\'t delete a service if it has any service instances that have components attached to them.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteServiceInputSchema)
  .output(DeleteServiceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
