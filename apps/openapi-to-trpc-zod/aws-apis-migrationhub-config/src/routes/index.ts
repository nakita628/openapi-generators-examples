import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlRouter } from './x-amz-target-aws-migration-hub-multi-account-service-create-home-region-control'
import { XAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsRouter } from './x-amz-target-aws-migration-hub-multi-account-service-describe-home-region-controls'
import { XAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionRouter } from './x-amz-target-aws-migration-hub-multi-account-service-get-home-region'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControl:
    XAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlRouter,
  XAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControls:
    XAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsRouter,
  XAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegion:
    XAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionRouter,
})
