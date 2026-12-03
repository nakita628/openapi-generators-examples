import { os } from '@orpc/server'
import {
  UpdateTemplateSyncConfigInputSchema,
  UpdateTemplateSyncConfigOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720UpdateTemplateSyncConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig',
    description:
      'Update template sync configuration parameters, except for the <code>templateName</code> and <code>templateType</code>. Repository details (branch, name, and provider) should be of a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
    successDescription: 'Success',
  })
  .input(UpdateTemplateSyncConfigInputSchema)
  .output(UpdateTemplateSyncConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
