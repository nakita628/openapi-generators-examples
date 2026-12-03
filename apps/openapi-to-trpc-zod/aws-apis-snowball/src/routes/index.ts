import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSIESnowballJobManagementServiceCancelClusterRouter } from './x-amz-target-awsie-snowball-job-management-service-cancel-cluster'
import { XAmzTargetAWSIESnowballJobManagementServiceCancelJobRouter } from './x-amz-target-awsie-snowball-job-management-service-cancel-job'
import { XAmzTargetAWSIESnowballJobManagementServiceCreateAddressRouter } from './x-amz-target-awsie-snowball-job-management-service-create-address'
import { XAmzTargetAWSIESnowballJobManagementServiceCreateClusterRouter } from './x-amz-target-awsie-snowball-job-management-service-create-cluster'
import { XAmzTargetAWSIESnowballJobManagementServiceCreateJobRouter } from './x-amz-target-awsie-snowball-job-management-service-create-job'
import { XAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingRouter } from './x-amz-target-awsie-snowball-job-management-service-create-long-term-pricing'
import { XAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelRouter } from './x-amz-target-awsie-snowball-job-management-service-create-return-shipping-label'
import { XAmzTargetAWSIESnowballJobManagementServiceDescribeAddressRouter } from './x-amz-target-awsie-snowball-job-management-service-describe-address'
import { XAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesRouter } from './x-amz-target-awsie-snowball-job-management-service-describe-addresses'
import { XAmzTargetAWSIESnowballJobManagementServiceDescribeClusterRouter } from './x-amz-target-awsie-snowball-job-management-service-describe-cluster'
import { XAmzTargetAWSIESnowballJobManagementServiceDescribeJobRouter } from './x-amz-target-awsie-snowball-job-management-service-describe-job'
import { XAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelRouter } from './x-amz-target-awsie-snowball-job-management-service-describe-return-shipping-label'
import { XAmzTargetAWSIESnowballJobManagementServiceGetJobManifestRouter } from './x-amz-target-awsie-snowball-job-management-service-get-job-manifest'
import { XAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeRouter } from './x-amz-target-awsie-snowball-job-management-service-get-job-unlock-code'
import { XAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageRouter } from './x-amz-target-awsie-snowball-job-management-service-get-snowball-usage'
import { XAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesRouter } from './x-amz-target-awsie-snowball-job-management-service-get-software-updates'
import { XAmzTargetAWSIESnowballJobManagementServiceListClusterJobsRouter } from './x-amz-target-awsie-snowball-job-management-service-list-cluster-jobs'
import { XAmzTargetAWSIESnowballJobManagementServiceListClustersRouter } from './x-amz-target-awsie-snowball-job-management-service-list-clusters'
import { XAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesRouter } from './x-amz-target-awsie-snowball-job-management-service-list-compatible-images'
import { XAmzTargetAWSIESnowballJobManagementServiceListJobsRouter } from './x-amz-target-awsie-snowball-job-management-service-list-jobs'
import { XAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingRouter } from './x-amz-target-awsie-snowball-job-management-service-list-long-term-pricing'
import { XAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsRouter } from './x-amz-target-awsie-snowball-job-management-service-list-service-versions'
import { XAmzTargetAWSIESnowballJobManagementServiceUpdateClusterRouter } from './x-amz-target-awsie-snowball-job-management-service-update-cluster'
import { XAmzTargetAWSIESnowballJobManagementServiceUpdateJobRouter } from './x-amz-target-awsie-snowball-job-management-service-update-job'
import { XAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateRouter } from './x-amz-target-awsie-snowball-job-management-service-update-job-shipment-state'
import { XAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingRouter } from './x-amz-target-awsie-snowball-job-management-service-update-long-term-pricing'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSIESnowballJobManagementServiceCancelCluster:
    XAmzTargetAWSIESnowballJobManagementServiceCancelClusterRouter,
  XAmzTargetAWSIESnowballJobManagementServiceCancelJob:
    XAmzTargetAWSIESnowballJobManagementServiceCancelJobRouter,
  XAmzTargetAWSIESnowballJobManagementServiceCreateAddress:
    XAmzTargetAWSIESnowballJobManagementServiceCreateAddressRouter,
  XAmzTargetAWSIESnowballJobManagementServiceCreateCluster:
    XAmzTargetAWSIESnowballJobManagementServiceCreateClusterRouter,
  XAmzTargetAWSIESnowballJobManagementServiceCreateJob:
    XAmzTargetAWSIESnowballJobManagementServiceCreateJobRouter,
  XAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricing:
    XAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingRouter,
  XAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabel:
    XAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelRouter,
  XAmzTargetAWSIESnowballJobManagementServiceDescribeAddress:
    XAmzTargetAWSIESnowballJobManagementServiceDescribeAddressRouter,
  XAmzTargetAWSIESnowballJobManagementServiceDescribeAddresses:
    XAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesRouter,
  XAmzTargetAWSIESnowballJobManagementServiceDescribeCluster:
    XAmzTargetAWSIESnowballJobManagementServiceDescribeClusterRouter,
  XAmzTargetAWSIESnowballJobManagementServiceDescribeJob:
    XAmzTargetAWSIESnowballJobManagementServiceDescribeJobRouter,
  XAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabel:
    XAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelRouter,
  XAmzTargetAWSIESnowballJobManagementServiceGetJobManifest:
    XAmzTargetAWSIESnowballJobManagementServiceGetJobManifestRouter,
  XAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCode:
    XAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeRouter,
  XAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsage:
    XAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageRouter,
  XAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdates:
    XAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesRouter,
  XAmzTargetAWSIESnowballJobManagementServiceListClusterJobs:
    XAmzTargetAWSIESnowballJobManagementServiceListClusterJobsRouter,
  XAmzTargetAWSIESnowballJobManagementServiceListClusters:
    XAmzTargetAWSIESnowballJobManagementServiceListClustersRouter,
  XAmzTargetAWSIESnowballJobManagementServiceListCompatibleImages:
    XAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesRouter,
  XAmzTargetAWSIESnowballJobManagementServiceListJobs:
    XAmzTargetAWSIESnowballJobManagementServiceListJobsRouter,
  XAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing:
    XAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingRouter,
  XAmzTargetAWSIESnowballJobManagementServiceListServiceVersions:
    XAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsRouter,
  XAmzTargetAWSIESnowballJobManagementServiceUpdateCluster:
    XAmzTargetAWSIESnowballJobManagementServiceUpdateClusterRouter,
  XAmzTargetAWSIESnowballJobManagementServiceUpdateJob:
    XAmzTargetAWSIESnowballJobManagementServiceUpdateJobRouter,
  XAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentState:
    XAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateRouter,
  XAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricing:
    XAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingRouter,
})
