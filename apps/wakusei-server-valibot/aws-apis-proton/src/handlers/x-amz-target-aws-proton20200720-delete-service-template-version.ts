import { os } from '@orpc/server'
import {
  DeleteServiceTemplateVersionInputSchema,
  DeleteServiceTemplateVersionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720DeleteServiceTemplateVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion',
    description:
      "<p>If no other minor versions of a service template exist, delete a major version of the service template if it's not the <code>Recommended</code> version. Delete the <code>Recommended</code> version of the service template if no other major versions or minor versions of the service template exist. A major version of a service template is a version that <i>isn't</i> backwards compatible.</p> <p>Delete a minor version of a service template if it's not the <code>Recommended</code> version. Delete a <code>Recommended</code> minor version of the service template if no other minor versions of the service template exist. A minor version of a service template is a version that's backwards compatible.</p>",
    successDescription: 'Success',
  })
  .input(DeleteServiceTemplateVersionInputSchema)
  .output(DeleteServiceTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
