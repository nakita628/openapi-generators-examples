import { os } from '@orpc/server'

export const postXAmzTargetAWSOrganizationsV20161128DeleteOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization',
    description:
      'Deletes the organization. You can delete an organization only by using credentials from the management account. The organization must be empty of member accounts.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
