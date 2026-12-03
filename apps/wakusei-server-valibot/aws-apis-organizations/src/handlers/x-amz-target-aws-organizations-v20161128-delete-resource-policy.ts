import { os } from '@orpc/server'

export const postXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy',
    description:
      "<p>Deletes the resource policy from your organization.</p> <p>You can only call this operation from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
