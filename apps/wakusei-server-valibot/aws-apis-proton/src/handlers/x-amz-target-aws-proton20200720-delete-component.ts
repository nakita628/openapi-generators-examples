import { os } from '@orpc/server'
import { DeleteComponentInputSchema, DeleteComponentOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720DeleteComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteComponent',
    description:
      '<p>Delete an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteComponentInputSchema)
  .output(DeleteComponentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
