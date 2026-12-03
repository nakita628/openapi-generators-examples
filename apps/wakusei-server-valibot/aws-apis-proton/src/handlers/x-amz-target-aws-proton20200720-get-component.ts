import { os } from '@orpc/server'
import { GetComponentInputSchema, GetComponentOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetComponent',
    description:
      '<p>Get detailed data for a component.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GetComponentInputSchema)
  .output(GetComponentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
