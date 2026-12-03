import { initTRPC } from '@trpc/server'
import { XAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetRouter } from './x-amz-target-photon-admin-proxy-service-associate-application-fleet'
import { XAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementRouter } from './x-amz-target-photon-admin-proxy-service-associate-application-to-entitlement'
import { XAmzTargetPhotonAdminProxyServiceAssociateFleetRouter } from './x-amz-target-photon-admin-proxy-service-associate-fleet'
import { XAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackRouter } from './x-amz-target-photon-admin-proxy-service-batch-associate-user-stack'
import { XAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackRouter } from './x-amz-target-photon-admin-proxy-service-batch-disassociate-user-stack'
import { XAmzTargetPhotonAdminProxyServiceCopyImageRouter } from './x-amz-target-photon-admin-proxy-service-copy-image'
import { XAmzTargetPhotonAdminProxyServiceCreateAppBlockRouter } from './x-amz-target-photon-admin-proxy-service-create-app-block'
import { XAmzTargetPhotonAdminProxyServiceCreateApplicationRouter } from './x-amz-target-photon-admin-proxy-service-create-application'
import { XAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigRouter } from './x-amz-target-photon-admin-proxy-service-create-directory-config'
import { XAmzTargetPhotonAdminProxyServiceCreateEntitlementRouter } from './x-amz-target-photon-admin-proxy-service-create-entitlement'
import { XAmzTargetPhotonAdminProxyServiceCreateFleetRouter } from './x-amz-target-photon-admin-proxy-service-create-fleet'
import { XAmzTargetPhotonAdminProxyServiceCreateImageBuilderRouter } from './x-amz-target-photon-admin-proxy-service-create-image-builder'
import { XAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLRouter } from './x-amz-target-photon-admin-proxy-service-create-image-builder-streaming-url'
import { XAmzTargetPhotonAdminProxyServiceCreateStackRouter } from './x-amz-target-photon-admin-proxy-service-create-stack'
import { XAmzTargetPhotonAdminProxyServiceCreateStreamingURLRouter } from './x-amz-target-photon-admin-proxy-service-create-streaming-url'
import { XAmzTargetPhotonAdminProxyServiceCreateUpdatedImageRouter } from './x-amz-target-photon-admin-proxy-service-create-updated-image'
import { XAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionRouter } from './x-amz-target-photon-admin-proxy-service-create-usage-report-subscription'
import { XAmzTargetPhotonAdminProxyServiceCreateUserRouter } from './x-amz-target-photon-admin-proxy-service-create-user'
import { XAmzTargetPhotonAdminProxyServiceDeleteAppBlockRouter } from './x-amz-target-photon-admin-proxy-service-delete-app-block'
import { XAmzTargetPhotonAdminProxyServiceDeleteApplicationRouter } from './x-amz-target-photon-admin-proxy-service-delete-application'
import { XAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigRouter } from './x-amz-target-photon-admin-proxy-service-delete-directory-config'
import { XAmzTargetPhotonAdminProxyServiceDeleteEntitlementRouter } from './x-amz-target-photon-admin-proxy-service-delete-entitlement'
import { XAmzTargetPhotonAdminProxyServiceDeleteFleetRouter } from './x-amz-target-photon-admin-proxy-service-delete-fleet'
import { XAmzTargetPhotonAdminProxyServiceDeleteImageRouter } from './x-amz-target-photon-admin-proxy-service-delete-image'
import { XAmzTargetPhotonAdminProxyServiceDeleteImageBuilderRouter } from './x-amz-target-photon-admin-proxy-service-delete-image-builder'
import { XAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsRouter } from './x-amz-target-photon-admin-proxy-service-delete-image-permissions'
import { XAmzTargetPhotonAdminProxyServiceDeleteStackRouter } from './x-amz-target-photon-admin-proxy-service-delete-stack'
import { XAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionRouter } from './x-amz-target-photon-admin-proxy-service-delete-usage-report-subscription'
import { XAmzTargetPhotonAdminProxyServiceDeleteUserRouter } from './x-amz-target-photon-admin-proxy-service-delete-user'
import { XAmzTargetPhotonAdminProxyServiceDescribeAppBlocksRouter } from './x-amz-target-photon-admin-proxy-service-describe-app-blocks'
import { XAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsRouter } from './x-amz-target-photon-admin-proxy-service-describe-application-fleet-associations'
import { XAmzTargetPhotonAdminProxyServiceDescribeApplicationsRouter } from './x-amz-target-photon-admin-proxy-service-describe-applications'
import { XAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsRouter } from './x-amz-target-photon-admin-proxy-service-describe-directory-configs'
import { XAmzTargetPhotonAdminProxyServiceDescribeEntitlementsRouter } from './x-amz-target-photon-admin-proxy-service-describe-entitlements'
import { XAmzTargetPhotonAdminProxyServiceDescribeFleetsRouter } from './x-amz-target-photon-admin-proxy-service-describe-fleets'
import { XAmzTargetPhotonAdminProxyServiceDescribeImageBuildersRouter } from './x-amz-target-photon-admin-proxy-service-describe-image-builders'
import { XAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsRouter } from './x-amz-target-photon-admin-proxy-service-describe-image-permissions'
import { XAmzTargetPhotonAdminProxyServiceDescribeImagesRouter } from './x-amz-target-photon-admin-proxy-service-describe-images'
import { XAmzTargetPhotonAdminProxyServiceDescribeSessionsRouter } from './x-amz-target-photon-admin-proxy-service-describe-sessions'
import { XAmzTargetPhotonAdminProxyServiceDescribeStacksRouter } from './x-amz-target-photon-admin-proxy-service-describe-stacks'
import { XAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsRouter } from './x-amz-target-photon-admin-proxy-service-describe-usage-report-subscriptions'
import { XAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsRouter } from './x-amz-target-photon-admin-proxy-service-describe-user-stack-associations'
import { XAmzTargetPhotonAdminProxyServiceDescribeUsersRouter } from './x-amz-target-photon-admin-proxy-service-describe-users'
import { XAmzTargetPhotonAdminProxyServiceDisableUserRouter } from './x-amz-target-photon-admin-proxy-service-disable-user'
import { XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetRouter } from './x-amz-target-photon-admin-proxy-service-disassociate-application-fleet'
import { XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementRouter } from './x-amz-target-photon-admin-proxy-service-disassociate-application-from-entitlement'
import { XAmzTargetPhotonAdminProxyServiceDisassociateFleetRouter } from './x-amz-target-photon-admin-proxy-service-disassociate-fleet'
import { XAmzTargetPhotonAdminProxyServiceEnableUserRouter } from './x-amz-target-photon-admin-proxy-service-enable-user'
import { XAmzTargetPhotonAdminProxyServiceExpireSessionRouter } from './x-amz-target-photon-admin-proxy-service-expire-session'
import { XAmzTargetPhotonAdminProxyServiceListAssociatedFleetsRouter } from './x-amz-target-photon-admin-proxy-service-list-associated-fleets'
import { XAmzTargetPhotonAdminProxyServiceListAssociatedStacksRouter } from './x-amz-target-photon-admin-proxy-service-list-associated-stacks'
import { XAmzTargetPhotonAdminProxyServiceListEntitledApplicationsRouter } from './x-amz-target-photon-admin-proxy-service-list-entitled-applications'
import { XAmzTargetPhotonAdminProxyServiceListTagsForResourceRouter } from './x-amz-target-photon-admin-proxy-service-list-tags-for-resource'
import { XAmzTargetPhotonAdminProxyServiceStartFleetRouter } from './x-amz-target-photon-admin-proxy-service-start-fleet'
import { XAmzTargetPhotonAdminProxyServiceStartImageBuilderRouter } from './x-amz-target-photon-admin-proxy-service-start-image-builder'
import { XAmzTargetPhotonAdminProxyServiceStopFleetRouter } from './x-amz-target-photon-admin-proxy-service-stop-fleet'
import { XAmzTargetPhotonAdminProxyServiceStopImageBuilderRouter } from './x-amz-target-photon-admin-proxy-service-stop-image-builder'
import { XAmzTargetPhotonAdminProxyServiceTagResourceRouter } from './x-amz-target-photon-admin-proxy-service-tag-resource'
import { XAmzTargetPhotonAdminProxyServiceUntagResourceRouter } from './x-amz-target-photon-admin-proxy-service-untag-resource'
import { XAmzTargetPhotonAdminProxyServiceUpdateApplicationRouter } from './x-amz-target-photon-admin-proxy-service-update-application'
import { XAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigRouter } from './x-amz-target-photon-admin-proxy-service-update-directory-config'
import { XAmzTargetPhotonAdminProxyServiceUpdateEntitlementRouter } from './x-amz-target-photon-admin-proxy-service-update-entitlement'
import { XAmzTargetPhotonAdminProxyServiceUpdateFleetRouter } from './x-amz-target-photon-admin-proxy-service-update-fleet'
import { XAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsRouter } from './x-amz-target-photon-admin-proxy-service-update-image-permissions'
import { XAmzTargetPhotonAdminProxyServiceUpdateStackRouter } from './x-amz-target-photon-admin-proxy-service-update-stack'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetPhotonAdminProxyServiceAssociateApplicationFleet:
    XAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetRouter,
  XAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlement:
    XAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementRouter,
  XAmzTargetPhotonAdminProxyServiceAssociateFleet:
    XAmzTargetPhotonAdminProxyServiceAssociateFleetRouter,
  XAmzTargetPhotonAdminProxyServiceBatchAssociateUserStack:
    XAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackRouter,
  XAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStack:
    XAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackRouter,
  XAmzTargetPhotonAdminProxyServiceCopyImage: XAmzTargetPhotonAdminProxyServiceCopyImageRouter,
  XAmzTargetPhotonAdminProxyServiceCreateAppBlock:
    XAmzTargetPhotonAdminProxyServiceCreateAppBlockRouter,
  XAmzTargetPhotonAdminProxyServiceCreateApplication:
    XAmzTargetPhotonAdminProxyServiceCreateApplicationRouter,
  XAmzTargetPhotonAdminProxyServiceCreateDirectoryConfig:
    XAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigRouter,
  XAmzTargetPhotonAdminProxyServiceCreateEntitlement:
    XAmzTargetPhotonAdminProxyServiceCreateEntitlementRouter,
  XAmzTargetPhotonAdminProxyServiceCreateFleet: XAmzTargetPhotonAdminProxyServiceCreateFleetRouter,
  XAmzTargetPhotonAdminProxyServiceCreateImageBuilder:
    XAmzTargetPhotonAdminProxyServiceCreateImageBuilderRouter,
  XAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURL:
    XAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLRouter,
  XAmzTargetPhotonAdminProxyServiceCreateStack: XAmzTargetPhotonAdminProxyServiceCreateStackRouter,
  XAmzTargetPhotonAdminProxyServiceCreateStreamingURL:
    XAmzTargetPhotonAdminProxyServiceCreateStreamingURLRouter,
  XAmzTargetPhotonAdminProxyServiceCreateUpdatedImage:
    XAmzTargetPhotonAdminProxyServiceCreateUpdatedImageRouter,
  XAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscription:
    XAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionRouter,
  XAmzTargetPhotonAdminProxyServiceCreateUser: XAmzTargetPhotonAdminProxyServiceCreateUserRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteAppBlock:
    XAmzTargetPhotonAdminProxyServiceDeleteAppBlockRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteApplication:
    XAmzTargetPhotonAdminProxyServiceDeleteApplicationRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfig:
    XAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteEntitlement:
    XAmzTargetPhotonAdminProxyServiceDeleteEntitlementRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteFleet: XAmzTargetPhotonAdminProxyServiceDeleteFleetRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteImage: XAmzTargetPhotonAdminProxyServiceDeleteImageRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteImageBuilder:
    XAmzTargetPhotonAdminProxyServiceDeleteImageBuilderRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteImagePermissions:
    XAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteStack: XAmzTargetPhotonAdminProxyServiceDeleteStackRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscription:
    XAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionRouter,
  XAmzTargetPhotonAdminProxyServiceDeleteUser: XAmzTargetPhotonAdminProxyServiceDeleteUserRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeAppBlocks:
    XAmzTargetPhotonAdminProxyServiceDescribeAppBlocksRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociations:
    XAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeApplications:
    XAmzTargetPhotonAdminProxyServiceDescribeApplicationsRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigs:
    XAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeEntitlements:
    XAmzTargetPhotonAdminProxyServiceDescribeEntitlementsRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeFleets:
    XAmzTargetPhotonAdminProxyServiceDescribeFleetsRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeImageBuilders:
    XAmzTargetPhotonAdminProxyServiceDescribeImageBuildersRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeImagePermissions:
    XAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeImages:
    XAmzTargetPhotonAdminProxyServiceDescribeImagesRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeSessions:
    XAmzTargetPhotonAdminProxyServiceDescribeSessionsRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeStacks:
    XAmzTargetPhotonAdminProxyServiceDescribeStacksRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptions:
    XAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociations:
    XAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsRouter,
  XAmzTargetPhotonAdminProxyServiceDescribeUsers:
    XAmzTargetPhotonAdminProxyServiceDescribeUsersRouter,
  XAmzTargetPhotonAdminProxyServiceDisableUser: XAmzTargetPhotonAdminProxyServiceDisableUserRouter,
  XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleet:
    XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetRouter,
  XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlement:
    XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementRouter,
  XAmzTargetPhotonAdminProxyServiceDisassociateFleet:
    XAmzTargetPhotonAdminProxyServiceDisassociateFleetRouter,
  XAmzTargetPhotonAdminProxyServiceEnableUser: XAmzTargetPhotonAdminProxyServiceEnableUserRouter,
  XAmzTargetPhotonAdminProxyServiceExpireSession:
    XAmzTargetPhotonAdminProxyServiceExpireSessionRouter,
  XAmzTargetPhotonAdminProxyServiceListAssociatedFleets:
    XAmzTargetPhotonAdminProxyServiceListAssociatedFleetsRouter,
  XAmzTargetPhotonAdminProxyServiceListAssociatedStacks:
    XAmzTargetPhotonAdminProxyServiceListAssociatedStacksRouter,
  XAmzTargetPhotonAdminProxyServiceListEntitledApplications:
    XAmzTargetPhotonAdminProxyServiceListEntitledApplicationsRouter,
  XAmzTargetPhotonAdminProxyServiceListTagsForResource:
    XAmzTargetPhotonAdminProxyServiceListTagsForResourceRouter,
  XAmzTargetPhotonAdminProxyServiceStartFleet: XAmzTargetPhotonAdminProxyServiceStartFleetRouter,
  XAmzTargetPhotonAdminProxyServiceStartImageBuilder:
    XAmzTargetPhotonAdminProxyServiceStartImageBuilderRouter,
  XAmzTargetPhotonAdminProxyServiceStopFleet: XAmzTargetPhotonAdminProxyServiceStopFleetRouter,
  XAmzTargetPhotonAdminProxyServiceStopImageBuilder:
    XAmzTargetPhotonAdminProxyServiceStopImageBuilderRouter,
  XAmzTargetPhotonAdminProxyServiceTagResource: XAmzTargetPhotonAdminProxyServiceTagResourceRouter,
  XAmzTargetPhotonAdminProxyServiceUntagResource:
    XAmzTargetPhotonAdminProxyServiceUntagResourceRouter,
  XAmzTargetPhotonAdminProxyServiceUpdateApplication:
    XAmzTargetPhotonAdminProxyServiceUpdateApplicationRouter,
  XAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfig:
    XAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigRouter,
  XAmzTargetPhotonAdminProxyServiceUpdateEntitlement:
    XAmzTargetPhotonAdminProxyServiceUpdateEntitlementRouter,
  XAmzTargetPhotonAdminProxyServiceUpdateFleet: XAmzTargetPhotonAdminProxyServiceUpdateFleetRouter,
  XAmzTargetPhotonAdminProxyServiceUpdateImagePermissions:
    XAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsRouter,
  XAmzTargetPhotonAdminProxyServiceUpdateStack: XAmzTargetPhotonAdminProxyServiceUpdateStackRouter,
})
