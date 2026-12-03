import { os } from '@orpc/server'
import {
  UpdateOrganizationalUnitRequestSchema,
  UpdateOrganizationalUnitResponseSchema,
} from '../components'

export const postXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit',
    description:
      "<p>Renames the specified organizational unit (OU). The ID and ARN don't change. The child OUs and accounts remain in place, and any attached policies of the OU remain attached.</p> <p>This operation can be called only from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .input(UpdateOrganizationalUnitRequestSchema)
  .output(UpdateOrganizationalUnitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
