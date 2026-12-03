import { os } from '@orpc/server'
import { CreateComponentInputSchema, CreateComponentOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720CreateComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CreateComponent',
    description:
      '<p>Create an Proton component. A component is an infrastructure extension for a service instance.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(CreateComponentInputSchema)
  .output(CreateComponentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
