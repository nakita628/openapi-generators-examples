import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSLicenseManagerAcceptGrantRouter } from './x-amz-target-aws-license-manager-accept-grant'
import { XAmzTargetAWSLicenseManagerCheckInLicenseRouter } from './x-amz-target-aws-license-manager-check-in-license'
import { XAmzTargetAWSLicenseManagerCheckoutBorrowLicenseRouter } from './x-amz-target-aws-license-manager-checkout-borrow-license'
import { XAmzTargetAWSLicenseManagerCheckoutLicenseRouter } from './x-amz-target-aws-license-manager-checkout-license'
import { XAmzTargetAWSLicenseManagerCreateGrantRouter } from './x-amz-target-aws-license-manager-create-grant'
import { XAmzTargetAWSLicenseManagerCreateGrantVersionRouter } from './x-amz-target-aws-license-manager-create-grant-version'
import { XAmzTargetAWSLicenseManagerCreateLicenseRouter } from './x-amz-target-aws-license-manager-create-license'
import { XAmzTargetAWSLicenseManagerCreateLicenseConfigurationRouter } from './x-amz-target-aws-license-manager-create-license-configuration'
import { XAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceRouter } from './x-amz-target-aws-license-manager-create-license-conversion-task-for-resource'
import { XAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorRouter } from './x-amz-target-aws-license-manager-create-license-manager-report-generator'
import { XAmzTargetAWSLicenseManagerCreateLicenseVersionRouter } from './x-amz-target-aws-license-manager-create-license-version'
import { XAmzTargetAWSLicenseManagerCreateTokenRouter } from './x-amz-target-aws-license-manager-create-token'
import { XAmzTargetAWSLicenseManagerDeleteGrantRouter } from './x-amz-target-aws-license-manager-delete-grant'
import { XAmzTargetAWSLicenseManagerDeleteLicenseRouter } from './x-amz-target-aws-license-manager-delete-license'
import { XAmzTargetAWSLicenseManagerDeleteLicenseConfigurationRouter } from './x-amz-target-aws-license-manager-delete-license-configuration'
import { XAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorRouter } from './x-amz-target-aws-license-manager-delete-license-manager-report-generator'
import { XAmzTargetAWSLicenseManagerDeleteTokenRouter } from './x-amz-target-aws-license-manager-delete-token'
import { XAmzTargetAWSLicenseManagerExtendLicenseConsumptionRouter } from './x-amz-target-aws-license-manager-extend-license-consumption'
import { XAmzTargetAWSLicenseManagerGetAccessTokenRouter } from './x-amz-target-aws-license-manager-get-access-token'
import { XAmzTargetAWSLicenseManagerGetGrantRouter } from './x-amz-target-aws-license-manager-get-grant'
import { XAmzTargetAWSLicenseManagerGetLicenseRouter } from './x-amz-target-aws-license-manager-get-license'
import { XAmzTargetAWSLicenseManagerGetLicenseConfigurationRouter } from './x-amz-target-aws-license-manager-get-license-configuration'
import { XAmzTargetAWSLicenseManagerGetLicenseConversionTaskRouter } from './x-amz-target-aws-license-manager-get-license-conversion-task'
import { XAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorRouter } from './x-amz-target-aws-license-manager-get-license-manager-report-generator'
import { XAmzTargetAWSLicenseManagerGetLicenseUsageRouter } from './x-amz-target-aws-license-manager-get-license-usage'
import { XAmzTargetAWSLicenseManagerGetServiceSettingsRouter } from './x-amz-target-aws-license-manager-get-service-settings'
import { XAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationRouter } from './x-amz-target-aws-license-manager-list-associations-for-license-configuration'
import { XAmzTargetAWSLicenseManagerListDistributedGrantsRouter } from './x-amz-target-aws-license-manager-list-distributed-grants'
import { XAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsRouter } from './x-amz-target-aws-license-manager-list-failures-for-license-configuration-operations'
import { XAmzTargetAWSLicenseManagerListLicenseConfigurationsRouter } from './x-amz-target-aws-license-manager-list-license-configurations'
import { XAmzTargetAWSLicenseManagerListLicenseConversionTasksRouter } from './x-amz-target-aws-license-manager-list-license-conversion-tasks'
import { XAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsRouter } from './x-amz-target-aws-license-manager-list-license-manager-report-generators'
import { XAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceRouter } from './x-amz-target-aws-license-manager-list-license-specifications-for-resource'
import { XAmzTargetAWSLicenseManagerListLicenseVersionsRouter } from './x-amz-target-aws-license-manager-list-license-versions'
import { XAmzTargetAWSLicenseManagerListLicensesRouter } from './x-amz-target-aws-license-manager-list-licenses'
import { XAmzTargetAWSLicenseManagerListReceivedGrantsRouter } from './x-amz-target-aws-license-manager-list-received-grants'
import { XAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationRouter } from './x-amz-target-aws-license-manager-list-received-grants-for-organization'
import { XAmzTargetAWSLicenseManagerListReceivedLicensesRouter } from './x-amz-target-aws-license-manager-list-received-licenses'
import { XAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationRouter } from './x-amz-target-aws-license-manager-list-received-licenses-for-organization'
import { XAmzTargetAWSLicenseManagerListResourceInventoryRouter } from './x-amz-target-aws-license-manager-list-resource-inventory'
import { XAmzTargetAWSLicenseManagerListTagsForResourceRouter } from './x-amz-target-aws-license-manager-list-tags-for-resource'
import { XAmzTargetAWSLicenseManagerListTokensRouter } from './x-amz-target-aws-license-manager-list-tokens'
import { XAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationRouter } from './x-amz-target-aws-license-manager-list-usage-for-license-configuration'
import { XAmzTargetAWSLicenseManagerRejectGrantRouter } from './x-amz-target-aws-license-manager-reject-grant'
import { XAmzTargetAWSLicenseManagerTagResourceRouter } from './x-amz-target-aws-license-manager-tag-resource'
import { XAmzTargetAWSLicenseManagerUntagResourceRouter } from './x-amz-target-aws-license-manager-untag-resource'
import { XAmzTargetAWSLicenseManagerUpdateLicenseConfigurationRouter } from './x-amz-target-aws-license-manager-update-license-configuration'
import { XAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorRouter } from './x-amz-target-aws-license-manager-update-license-manager-report-generator'
import { XAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceRouter } from './x-amz-target-aws-license-manager-update-license-specifications-for-resource'
import { XAmzTargetAWSLicenseManagerUpdateServiceSettingsRouter } from './x-amz-target-aws-license-manager-update-service-settings'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSLicenseManagerAcceptGrant: XAmzTargetAWSLicenseManagerAcceptGrantRouter,
  XAmzTargetAWSLicenseManagerCheckInLicense: XAmzTargetAWSLicenseManagerCheckInLicenseRouter,
  XAmzTargetAWSLicenseManagerCheckoutBorrowLicense:
    XAmzTargetAWSLicenseManagerCheckoutBorrowLicenseRouter,
  XAmzTargetAWSLicenseManagerCheckoutLicense: XAmzTargetAWSLicenseManagerCheckoutLicenseRouter,
  XAmzTargetAWSLicenseManagerCreateGrant: XAmzTargetAWSLicenseManagerCreateGrantRouter,
  XAmzTargetAWSLicenseManagerCreateGrantVersion:
    XAmzTargetAWSLicenseManagerCreateGrantVersionRouter,
  XAmzTargetAWSLicenseManagerCreateLicense: XAmzTargetAWSLicenseManagerCreateLicenseRouter,
  XAmzTargetAWSLicenseManagerCreateLicenseConfiguration:
    XAmzTargetAWSLicenseManagerCreateLicenseConfigurationRouter,
  XAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResource:
    XAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceRouter,
  XAmzTargetAWSLicenseManagerCreateLicenseManagerReportGenerator:
    XAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorRouter,
  XAmzTargetAWSLicenseManagerCreateLicenseVersion:
    XAmzTargetAWSLicenseManagerCreateLicenseVersionRouter,
  XAmzTargetAWSLicenseManagerCreateToken: XAmzTargetAWSLicenseManagerCreateTokenRouter,
  XAmzTargetAWSLicenseManagerDeleteGrant: XAmzTargetAWSLicenseManagerDeleteGrantRouter,
  XAmzTargetAWSLicenseManagerDeleteLicense: XAmzTargetAWSLicenseManagerDeleteLicenseRouter,
  XAmzTargetAWSLicenseManagerDeleteLicenseConfiguration:
    XAmzTargetAWSLicenseManagerDeleteLicenseConfigurationRouter,
  XAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGenerator:
    XAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorRouter,
  XAmzTargetAWSLicenseManagerDeleteToken: XAmzTargetAWSLicenseManagerDeleteTokenRouter,
  XAmzTargetAWSLicenseManagerExtendLicenseConsumption:
    XAmzTargetAWSLicenseManagerExtendLicenseConsumptionRouter,
  XAmzTargetAWSLicenseManagerGetAccessToken: XAmzTargetAWSLicenseManagerGetAccessTokenRouter,
  XAmzTargetAWSLicenseManagerGetGrant: XAmzTargetAWSLicenseManagerGetGrantRouter,
  XAmzTargetAWSLicenseManagerGetLicense: XAmzTargetAWSLicenseManagerGetLicenseRouter,
  XAmzTargetAWSLicenseManagerGetLicenseConfiguration:
    XAmzTargetAWSLicenseManagerGetLicenseConfigurationRouter,
  XAmzTargetAWSLicenseManagerGetLicenseConversionTask:
    XAmzTargetAWSLicenseManagerGetLicenseConversionTaskRouter,
  XAmzTargetAWSLicenseManagerGetLicenseManagerReportGenerator:
    XAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorRouter,
  XAmzTargetAWSLicenseManagerGetLicenseUsage: XAmzTargetAWSLicenseManagerGetLicenseUsageRouter,
  XAmzTargetAWSLicenseManagerGetServiceSettings:
    XAmzTargetAWSLicenseManagerGetServiceSettingsRouter,
  XAmzTargetAWSLicenseManagerListAssociationsForLicenseConfiguration:
    XAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationRouter,
  XAmzTargetAWSLicenseManagerListDistributedGrants:
    XAmzTargetAWSLicenseManagerListDistributedGrantsRouter,
  XAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperations:
    XAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsRouter,
  XAmzTargetAWSLicenseManagerListLicenseConfigurations:
    XAmzTargetAWSLicenseManagerListLicenseConfigurationsRouter,
  XAmzTargetAWSLicenseManagerListLicenseConversionTasks:
    XAmzTargetAWSLicenseManagerListLicenseConversionTasksRouter,
  XAmzTargetAWSLicenseManagerListLicenseManagerReportGenerators:
    XAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsRouter,
  XAmzTargetAWSLicenseManagerListLicenseSpecificationsForResource:
    XAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceRouter,
  XAmzTargetAWSLicenseManagerListLicenseVersions:
    XAmzTargetAWSLicenseManagerListLicenseVersionsRouter,
  XAmzTargetAWSLicenseManagerListLicenses: XAmzTargetAWSLicenseManagerListLicensesRouter,
  XAmzTargetAWSLicenseManagerListReceivedGrants:
    XAmzTargetAWSLicenseManagerListReceivedGrantsRouter,
  XAmzTargetAWSLicenseManagerListReceivedGrantsForOrganization:
    XAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationRouter,
  XAmzTargetAWSLicenseManagerListReceivedLicenses:
    XAmzTargetAWSLicenseManagerListReceivedLicensesRouter,
  XAmzTargetAWSLicenseManagerListReceivedLicensesForOrganization:
    XAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationRouter,
  XAmzTargetAWSLicenseManagerListResourceInventory:
    XAmzTargetAWSLicenseManagerListResourceInventoryRouter,
  XAmzTargetAWSLicenseManagerListTagsForResource:
    XAmzTargetAWSLicenseManagerListTagsForResourceRouter,
  XAmzTargetAWSLicenseManagerListTokens: XAmzTargetAWSLicenseManagerListTokensRouter,
  XAmzTargetAWSLicenseManagerListUsageForLicenseConfiguration:
    XAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationRouter,
  XAmzTargetAWSLicenseManagerRejectGrant: XAmzTargetAWSLicenseManagerRejectGrantRouter,
  XAmzTargetAWSLicenseManagerTagResource: XAmzTargetAWSLicenseManagerTagResourceRouter,
  XAmzTargetAWSLicenseManagerUntagResource: XAmzTargetAWSLicenseManagerUntagResourceRouter,
  XAmzTargetAWSLicenseManagerUpdateLicenseConfiguration:
    XAmzTargetAWSLicenseManagerUpdateLicenseConfigurationRouter,
  XAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGenerator:
    XAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorRouter,
  XAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResource:
    XAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceRouter,
  XAmzTargetAWSLicenseManagerUpdateServiceSettings:
    XAmzTargetAWSLicenseManagerUpdateServiceSettingsRouter,
})
