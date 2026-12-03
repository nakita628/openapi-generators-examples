import { os } from '@orpc/server'
import { CreateOrganizationRequestSchema, CreateOrganizationResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128CreateOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization',
    description:
      '<p>Creates an Amazon Web Services organization. The account whose user is calling the <code>CreateOrganization</code> operation automatically becomes the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">management account</a> of the new organization.</p> <p>This operation must be called using credentials from the account that is to become the new organization\'s management account. The principal must also have the relevant IAM permissions.</p> <p>By default (or if you set the <code>FeatureSet</code> parameter to <code>ALL</code>), the new organization is created with all features enabled and service control policies automatically enabled in the root. If you instead choose to create the organization supporting only the consolidated billing features by setting the <code>FeatureSet</code> parameter to <code>CONSOLIDATED_BILLING"</code>, no policy types are enabled by default, and you can\'t use organization policies</p>',
    successDescription: 'Success',
  })
  .input(CreateOrganizationRequestSchema)
  .output(CreateOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
