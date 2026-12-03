import { os } from '@orpc/server'
import {
  RegisterOrganizationDelegatedAdminRequestSchema,
  RegisterOrganizationDelegatedAdminResponseSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RegisterOrganizationDelegatedAdmin =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
      description:
        'Registers an organization’s member account as the CloudTrail delegated administrator.',
      successDescription: 'Success',
    })
    .input(RegisterOrganizationDelegatedAdminRequestSchema)
    .output(RegisterOrganizationDelegatedAdminResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
