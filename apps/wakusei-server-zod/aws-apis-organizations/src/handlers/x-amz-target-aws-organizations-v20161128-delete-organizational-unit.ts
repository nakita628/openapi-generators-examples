import { os } from '@orpc/server'
import { DeleteOrganizationalUnitRequestSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit',
    description:
      "<p>Deletes an organizational unit (OU) from a root or another OU. You must first remove all accounts and child OUs from the OU that you want to delete.</p> <p>This operation can be called only from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .input(DeleteOrganizationalUnitRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
