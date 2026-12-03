import { oc } from '@orpc/contract'
import {
  AcceptGrantRequestSchema,
  AcceptGrantResponseSchema,
  CheckInLicenseRequestSchema,
  CheckInLicenseResponseSchema,
  CheckoutBorrowLicenseRequestSchema,
  CheckoutBorrowLicenseResponseSchema,
  CheckoutLicenseRequestSchema,
  CheckoutLicenseResponseSchema,
  CreateGrantRequestSchema,
  CreateGrantResponseSchema,
  CreateGrantVersionRequestSchema,
  CreateGrantVersionResponseSchema,
  CreateLicenseConfigurationRequestSchema,
  CreateLicenseConfigurationResponseSchema,
  CreateLicenseConversionTaskForResourceRequestSchema,
  CreateLicenseConversionTaskForResourceResponseSchema,
  CreateLicenseManagerReportGeneratorRequestSchema,
  CreateLicenseManagerReportGeneratorResponseSchema,
  CreateLicenseRequestSchema,
  CreateLicenseResponseSchema,
  CreateLicenseVersionRequestSchema,
  CreateLicenseVersionResponseSchema,
  CreateTokenRequestSchema,
  CreateTokenResponseSchema,
  DeleteGrantRequestSchema,
  DeleteGrantResponseSchema,
  DeleteLicenseConfigurationRequestSchema,
  DeleteLicenseConfigurationResponseSchema,
  DeleteLicenseManagerReportGeneratorRequestSchema,
  DeleteLicenseManagerReportGeneratorResponseSchema,
  DeleteLicenseRequestSchema,
  DeleteLicenseResponseSchema,
  DeleteTokenRequestSchema,
  DeleteTokenResponseSchema,
  ExtendLicenseConsumptionRequestSchema,
  ExtendLicenseConsumptionResponseSchema,
  GetAccessTokenRequestSchema,
  GetAccessTokenResponseSchema,
  GetGrantRequestSchema,
  GetGrantResponseSchema,
  GetLicenseConfigurationRequestSchema,
  GetLicenseConfigurationResponseSchema,
  GetLicenseConversionTaskRequestSchema,
  GetLicenseConversionTaskResponseSchema,
  GetLicenseManagerReportGeneratorRequestSchema,
  GetLicenseManagerReportGeneratorResponseSchema,
  GetLicenseRequestSchema,
  GetLicenseResponseSchema,
  GetLicenseUsageRequestSchema,
  GetLicenseUsageResponseSchema,
  GetServiceSettingsRequestSchema,
  GetServiceSettingsResponseSchema,
  ListAssociationsForLicenseConfigurationRequestSchema,
  ListAssociationsForLicenseConfigurationResponseSchema,
  ListDistributedGrantsRequestSchema,
  ListDistributedGrantsResponseSchema,
  ListFailuresForLicenseConfigurationOperationsRequestSchema,
  ListFailuresForLicenseConfigurationOperationsResponseSchema,
  ListLicenseConfigurationsRequestSchema,
  ListLicenseConfigurationsResponseSchema,
  ListLicenseConversionTasksRequestSchema,
  ListLicenseConversionTasksResponseSchema,
  ListLicenseManagerReportGeneratorsRequestSchema,
  ListLicenseManagerReportGeneratorsResponseSchema,
  ListLicenseSpecificationsForResourceRequestSchema,
  ListLicenseSpecificationsForResourceResponseSchema,
  ListLicenseVersionsRequestSchema,
  ListLicenseVersionsResponseSchema,
  ListLicensesRequestSchema,
  ListLicensesResponseSchema,
  ListReceivedGrantsForOrganizationRequestSchema,
  ListReceivedGrantsForOrganizationResponseSchema,
  ListReceivedGrantsRequestSchema,
  ListReceivedGrantsResponseSchema,
  ListReceivedLicensesForOrganizationRequestSchema,
  ListReceivedLicensesForOrganizationResponseSchema,
  ListReceivedLicensesRequestSchema,
  ListReceivedLicensesResponseSchema,
  ListResourceInventoryRequestSchema,
  ListResourceInventoryResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListTokensRequestSchema,
  ListTokensResponseSchema,
  ListUsageForLicenseConfigurationRequestSchema,
  ListUsageForLicenseConfigurationResponseSchema,
  RejectGrantRequestSchema,
  RejectGrantResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateLicenseConfigurationRequestSchema,
  UpdateLicenseConfigurationResponseSchema,
  UpdateLicenseManagerReportGeneratorRequestSchema,
  UpdateLicenseManagerReportGeneratorResponseSchema,
  UpdateLicenseSpecificationsForResourceRequestSchema,
  UpdateLicenseSpecificationsForResourceResponseSchema,
  UpdateServiceSettingsRequestSchema,
  UpdateServiceSettingsResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSLicenseManagerAcceptGrant: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.AcceptGrant',
      description: 'Accepts the specified grant.',
      successDescription: 'Success',
    })
    .input(AcceptGrantRequestSchema)
    .output(AcceptGrantResponseSchema),
  postXAmzTargetAWSLicenseManagerCheckInLicense: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CheckInLicense',
      description:
        'Checks in the specified license. Check in a license when it is no longer in use.',
      successDescription: 'Success',
    })
    .input(CheckInLicenseRequestSchema)
    .output(CheckInLicenseResponseSchema),
  postXAmzTargetAWSLicenseManagerCheckoutBorrowLicense: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
      description: 'Checks out the specified license for offline use.',
      successDescription: 'Success',
    })
    .input(CheckoutBorrowLicenseRequestSchema)
    .output(CheckoutBorrowLicenseResponseSchema),
  postXAmzTargetAWSLicenseManagerCheckoutLicense: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
      description:
        '<p>Checks out the specified license.</p> <note> <p>If the account that created the license is the same that is performing the check out, you must specify the account as the beneficiary.</p> </note>',
      successDescription: 'Success',
    })
    .input(CheckoutLicenseRequestSchema)
    .output(CheckoutLicenseResponseSchema),
  postXAmzTargetAWSLicenseManagerCreateGrant: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CreateGrant',
      description:
        'Creates a grant for the specified license. A grant shares the use of license entitlements with a specific Amazon Web Services account, an organization, or an organizational unit (OU). For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreateGrantRequestSchema)
    .output(CreateGrantResponseSchema),
  postXAmzTargetAWSLicenseManagerCreateGrantVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CreateGrantVersion',
      description:
        'Creates a new version of the specified grant. For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreateGrantVersionRequestSchema)
    .output(CreateGrantVersionResponseSchema),
  postXAmzTargetAWSLicenseManagerCreateLicense: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CreateLicense',
      description: 'Creates a license.',
      successDescription: 'Success',
    })
    .input(CreateLicenseRequestSchema)
    .output(CreateLicenseResponseSchema),
  postXAmzTargetAWSLicenseManagerCreateLicenseConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration',
      description:
        '<p>Creates a license configuration.</p> <p>A license configuration is an abstraction of a customer license agreement that can be consumed and enforced by License Manager. Components include specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), license affinity to host (how long a license must be associated with a host), and the number of licenses purchased and used.</p>',
      successDescription: 'Success',
    })
    .input(CreateLicenseConfigurationRequestSchema)
    .output(CreateLicenseConfigurationResponseSchema),
  postXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
      description: 'Creates a new license conversion task.',
      successDescription: 'Success',
    })
    .input(CreateLicenseConversionTaskForResourceRequestSchema)
    .output(CreateLicenseConversionTaskForResourceResponseSchema),
  postXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGenerator: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator',
      description: 'Creates a report generator.',
      successDescription: 'Success',
    })
    .input(CreateLicenseManagerReportGeneratorRequestSchema)
    .output(CreateLicenseManagerReportGeneratorResponseSchema),
  postXAmzTargetAWSLicenseManagerCreateLicenseVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion',
      description: 'Creates a new version of the specified license.',
      successDescription: 'Success',
    })
    .input(CreateLicenseVersionRequestSchema)
    .output(CreateLicenseVersionResponseSchema),
  postXAmzTargetAWSLicenseManagerCreateToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.CreateToken',
      description:
        '<p>Creates a long-lived token.</p> <p>A refresh token is a JWT token used to get an access token. With an access token, you can call AssumeRoleWithWebIdentity to get role credentials that you can use to call License Manager to manage the specified license.</p>',
      successDescription: 'Success',
    })
    .input(CreateTokenRequestSchema)
    .output(CreateTokenResponseSchema),
  postXAmzTargetAWSLicenseManagerDeleteGrant: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.DeleteGrant',
      description: 'Deletes the specified grant.',
      successDescription: 'Success',
    })
    .input(DeleteGrantRequestSchema)
    .output(DeleteGrantResponseSchema),
  postXAmzTargetAWSLicenseManagerDeleteLicense: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.DeleteLicense',
      description: 'Deletes the specified license.',
      successDescription: 'Success',
    })
    .input(DeleteLicenseRequestSchema)
    .output(DeleteLicenseResponseSchema),
  postXAmzTargetAWSLicenseManagerDeleteLicenseConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration',
      description:
        '<p>Deletes the specified license configuration.</p> <p>You cannot delete a license configuration that is in use.</p>',
      successDescription: 'Success',
    })
    .input(DeleteLicenseConfigurationRequestSchema)
    .output(DeleteLicenseConfigurationResponseSchema),
  postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGenerator: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator',
      description:
        '<p>Deletes the specified report generator.</p> <p>This action deletes the report generator, which stops it from generating future reports. The action cannot be reversed. It has no effect on the previous reports from this generator.</p>',
      successDescription: 'Success',
    })
    .input(DeleteLicenseManagerReportGeneratorRequestSchema)
    .output(DeleteLicenseManagerReportGeneratorResponseSchema),
  postXAmzTargetAWSLicenseManagerDeleteToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.DeleteToken',
      description: 'Deletes the specified token. Must be called in the license home Region.',
      successDescription: 'Success',
    })
    .input(DeleteTokenRequestSchema)
    .output(DeleteTokenResponseSchema),
  postXAmzTargetAWSLicenseManagerExtendLicenseConsumption: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption',
      description: 'Extends the expiration date for license consumption.',
      successDescription: 'Success',
    })
    .input(ExtendLicenseConsumptionRequestSchema)
    .output(ExtendLicenseConsumptionResponseSchema),
  postXAmzTargetAWSLicenseManagerGetAccessToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.GetAccessToken',
      description:
        'Gets a temporary access token to use with AssumeRoleWithWebIdentity. Access tokens are valid for one hour.',
      successDescription: 'Success',
    })
    .input(GetAccessTokenRequestSchema)
    .output(GetAccessTokenResponseSchema),
  postXAmzTargetAWSLicenseManagerGetGrant: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.GetGrant',
      description: 'Gets detailed information about the specified grant.',
      successDescription: 'Success',
    })
    .input(GetGrantRequestSchema)
    .output(GetGrantResponseSchema),
  postXAmzTargetAWSLicenseManagerGetLicense: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.GetLicense',
      description: 'Gets detailed information about the specified license.',
      successDescription: 'Success',
    })
    .input(GetLicenseRequestSchema)
    .output(GetLicenseResponseSchema),
  postXAmzTargetAWSLicenseManagerGetLicenseConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration',
      description: 'Gets detailed information about the specified license configuration.',
      successDescription: 'Success',
    })
    .input(GetLicenseConfigurationRequestSchema)
    .output(GetLicenseConfigurationResponseSchema),
  postXAmzTargetAWSLicenseManagerGetLicenseConversionTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask',
      description: 'Gets information about the specified license type conversion task.',
      successDescription: 'Success',
    })
    .input(GetLicenseConversionTaskRequestSchema)
    .output(GetLicenseConversionTaskResponseSchema),
  postXAmzTargetAWSLicenseManagerGetLicenseManagerReportGenerator: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator',
      description: 'Gets information about the specified report generator.',
      successDescription: 'Success',
    })
    .input(GetLicenseManagerReportGeneratorRequestSchema)
    .output(GetLicenseManagerReportGeneratorResponseSchema),
  postXAmzTargetAWSLicenseManagerGetLicenseUsage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.GetLicenseUsage',
      description: 'Gets detailed information about the usage of the specified license.',
      successDescription: 'Success',
    })
    .input(GetLicenseUsageRequestSchema)
    .output(GetLicenseUsageResponseSchema),
  postXAmzTargetAWSLicenseManagerGetServiceSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.GetServiceSettings',
      description: 'Gets the License Manager settings for the current Region.',
      successDescription: 'Success',
    })
    .input(GetServiceSettingsRequestSchema)
    .output(GetServiceSettingsResponseSchema),
  postXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration',
      description:
        '<p>Lists the resource associations for the specified license configuration.</p> <p>Resource associations need not consume licenses from a license configuration. For example, an AMI or a stopped instance might not consume a license (depending on the license rules).</p>',
      successDescription: 'Success',
    })
    .input(ListAssociationsForLicenseConfigurationRequestSchema)
    .output(ListAssociationsForLicenseConfigurationResponseSchema),
  postXAmzTargetAWSLicenseManagerListDistributedGrants: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListDistributedGrants',
      description: 'Lists the grants distributed for the specified license.',
      successDescription: 'Success',
    })
    .input(ListDistributedGrantsRequestSchema)
    .output(ListDistributedGrantsResponseSchema),
  postXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
      description: 'Lists the license configuration operations that failed.',
      successDescription: 'Success',
    })
    .input(ListFailuresForLicenseConfigurationOperationsRequestSchema)
    .output(ListFailuresForLicenseConfigurationOperationsResponseSchema),
  postXAmzTargetAWSLicenseManagerListLicenseConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations',
      description: 'Lists the license configurations for your account.',
      successDescription: 'Success',
    })
    .input(ListLicenseConfigurationsRequestSchema)
    .output(ListLicenseConfigurationsResponseSchema),
  postXAmzTargetAWSLicenseManagerListLicenseConversionTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks',
      description: 'Lists the license type conversion tasks for your account.',
      successDescription: 'Success',
    })
    .input(ListLicenseConversionTasksRequestSchema)
    .output(ListLicenseConversionTasksResponseSchema),
  postXAmzTargetAWSLicenseManagerListLicenseManagerReportGenerators: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators',
      description: 'Lists the report generators for your account.',
      successDescription: 'Success',
    })
    .input(ListLicenseManagerReportGeneratorsRequestSchema)
    .output(ListLicenseManagerReportGeneratorsResponseSchema),
  postXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
      description: 'Describes the license configurations for the specified resource.',
      successDescription: 'Success',
    })
    .input(ListLicenseSpecificationsForResourceRequestSchema)
    .output(ListLicenseSpecificationsForResourceResponseSchema),
  postXAmzTargetAWSLicenseManagerListLicenseVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseVersions',
      description: 'Lists all versions of the specified license.',
      successDescription: 'Success',
    })
    .input(ListLicenseVersionsRequestSchema)
    .output(ListLicenseVersionsResponseSchema),
  postXAmzTargetAWSLicenseManagerListLicenses: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListLicenses',
      description: 'Lists the licenses for your account.',
      successDescription: 'Success',
    })
    .input(ListLicensesRequestSchema)
    .output(ListLicensesResponseSchema),
  postXAmzTargetAWSLicenseManagerListReceivedGrants: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrants',
      description:
        'Lists grants that are received. Received grants are grants created while specifying the recipient as this Amazon Web Services account, your organization, or an organizational unit (OU) to which this member account belongs.',
      successDescription: 'Success',
    })
    .input(ListReceivedGrantsRequestSchema)
    .output(ListReceivedGrantsResponseSchema),
  postXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization',
      description: 'Lists the grants received for all accounts in the organization.',
      successDescription: 'Success',
    })
    .input(ListReceivedGrantsForOrganizationRequestSchema)
    .output(ListReceivedGrantsForOrganizationResponseSchema),
  postXAmzTargetAWSLicenseManagerListReceivedLicenses: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses',
      description: 'Lists received licenses.',
      successDescription: 'Success',
    })
    .input(ListReceivedLicensesRequestSchema)
    .output(ListReceivedLicensesResponseSchema),
  postXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization',
      description: 'Lists the licenses received for all accounts in the organization.',
      successDescription: 'Success',
    })
    .input(ListReceivedLicensesForOrganizationRequestSchema)
    .output(ListReceivedLicensesForOrganizationResponseSchema),
  postXAmzTargetAWSLicenseManagerListResourceInventory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListResourceInventory',
      description: 'Lists resources managed using Systems Manager inventory.',
      successDescription: 'Success',
    })
    .input(ListResourceInventoryRequestSchema)
    .output(ListResourceInventoryResponseSchema),
  postXAmzTargetAWSLicenseManagerListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListTagsForResource',
      description: 'Lists the tags for the specified license configuration.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSLicenseManagerListTokens: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListTokens',
      description: 'Lists your tokens.',
      successDescription: 'Success',
    })
    .input(ListTokensRequestSchema)
    .output(ListTokensResponseSchema),
  postXAmzTargetAWSLicenseManagerListUsageForLicenseConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
      description:
        'Lists all license usage records for a license configuration, displaying license consumption details by resource at a selected point in time. Use this action to audit the current license consumption for any license inventory and configuration.',
      successDescription: 'Success',
    })
    .input(ListUsageForLicenseConfigurationRequestSchema)
    .output(ListUsageForLicenseConfigurationResponseSchema),
  postXAmzTargetAWSLicenseManagerRejectGrant: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.RejectGrant',
      description: 'Rejects the specified grant.',
      successDescription: 'Success',
    })
    .input(RejectGrantRequestSchema)
    .output(RejectGrantResponseSchema),
  postXAmzTargetAWSLicenseManagerTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.TagResource',
      description: 'Adds the specified tags to the specified license configuration.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSLicenseManagerUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.UntagResource',
      description: 'Removes the specified tags from the specified license configuration.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSLicenseManagerUpdateLicenseConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration',
      description: 'Modifies the attributes of an existing license configuration.',
      successDescription: 'Success',
    })
    .input(UpdateLicenseConfigurationRequestSchema)
    .output(UpdateLicenseConfigurationResponseSchema),
  postXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGenerator: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
      description:
        '<p>Updates a report generator.</p> <p>After you make changes to a report generator, it starts generating new reports within 60 minutes of being updated.</p>',
      successDescription: 'Success',
    })
    .input(UpdateLicenseManagerReportGeneratorRequestSchema)
    .output(UpdateLicenseManagerReportGeneratorResponseSchema),
  postXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource',
      description:
        '<p>Adds or removes the specified license configurations for the specified Amazon Web Services resource.</p> <p>You can update the license specifications of AMIs, instances, and hosts. You cannot update the license specifications for launch templates and CloudFormation templates, as they send license configurations to the operation that creates the resource.</p>',
      successDescription: 'Success',
    })
    .input(UpdateLicenseSpecificationsForResourceRequestSchema)
    .output(UpdateLicenseSpecificationsForResourceResponseSchema),
  postXAmzTargetAWSLicenseManagerUpdateServiceSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings',
      description: 'Updates License Manager settings for the current Region.',
      successDescription: 'Success',
    })
    .input(UpdateServiceSettingsRequestSchema)
    .output(UpdateServiceSettingsResponseSchema),
}
