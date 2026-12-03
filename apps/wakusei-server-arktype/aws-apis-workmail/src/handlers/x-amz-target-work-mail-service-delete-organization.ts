import { os } from '@orpc/server'
import { DeleteOrganizationRequestSchema, DeleteOrganizationResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceDeleteOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteOrganization',
    description:
      'Deletes an WorkMail organization and all underlying AWS resources managed by WorkMail as part of the organization. You can choose whether to delete the associated directory. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/remove_organization.html">Removing an organization</a> in the <i>WorkMail Administrator Guide</i>.',
    successDescription: 'Success',
  })
  .input(DeleteOrganizationRequestSchema)
  .output(DeleteOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
