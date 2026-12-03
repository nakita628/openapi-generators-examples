import { os } from '@orpc/server'
import {
  DeregisterOrganizationDelegatedAdminRequestSchema,
  DeregisterOrganizationDelegatedAdminResponseSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeregisterOrganizationDelegatedAdmin =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeregisterOrganizationDelegatedAdmin',
      description:
        'Removes CloudTrail delegated administrator permissions from a member account in an organization.',
      successDescription: 'Success',
    })
    .input(DeregisterOrganizationDelegatedAdminRequestSchema)
    .output(DeregisterOrganizationDelegatedAdminResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
