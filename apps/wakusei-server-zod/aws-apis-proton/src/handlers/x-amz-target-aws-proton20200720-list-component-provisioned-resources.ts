import { os } from '@orpc/server'
import * as z from 'zod'
import { ListComponentProvisionedResourcesOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListComponentProvisionedResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources',
    description:
      '<p>List provisioned resources for a component with details.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      componentName: z.intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({ description: 'The name of the component whose provisioned resources you want.' }),
      ),
    }),
  )
  .output(ListComponentProvisionedResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
