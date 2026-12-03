import { os } from '@orpc/server'
import {
  DeleteEnvironmentTemplateVersionInputSchema,
  DeleteEnvironmentTemplateVersionOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion',
    description:
      "<p>If no other minor versions of an environment template exist, delete a major version of the environment template if it's not the <code>Recommended</code> version. Delete the <code>Recommended</code> version of the environment template if no other major versions or minor versions of the environment template exist. A major version of an environment template is a version that's not backward compatible.</p> <p>Delete a minor version of an environment template if it <i>isn't</i> the <code>Recommended</code> version. Delete a <code>Recommended</code> minor version of the environment template if no other minor versions of the environment template exist. A minor version of an environment template is a version that's backward compatible.</p>",
    successDescription: 'Success',
  })
  .input(DeleteEnvironmentTemplateVersionInputSchema)
  .output(DeleteEnvironmentTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
