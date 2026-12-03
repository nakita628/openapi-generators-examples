import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Router } from './x-amz-target-aws-cloud9-workspace-management-service-create-environment-ec2'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipRouter } from './x-amz-target-aws-cloud9-workspace-management-service-create-environment-membership'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentRouter } from './x-amz-target-aws-cloud9-workspace-management-service-delete-environment'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipRouter } from './x-amz-target-aws-cloud9-workspace-management-service-delete-environment-membership'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsRouter } from './x-amz-target-aws-cloud9-workspace-management-service-describe-environment-memberships'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusRouter } from './x-amz-target-aws-cloud9-workspace-management-service-describe-environment-status'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsRouter } from './x-amz-target-aws-cloud9-workspace-management-service-describe-environments'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsRouter } from './x-amz-target-aws-cloud9-workspace-management-service-list-environments'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceRouter } from './x-amz-target-aws-cloud9-workspace-management-service-list-tags-for-resource'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceRouter } from './x-amz-target-aws-cloud9-workspace-management-service-tag-resource'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceRouter } from './x-amz-target-aws-cloud9-workspace-management-service-untag-resource'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentRouter } from './x-amz-target-aws-cloud9-workspace-management-service-update-environment'
import { XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipRouter } from './x-amz-target-aws-cloud9-workspace-management-service-update-environment-membership'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2:
    XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Router,
  XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembership:
    XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironment:
    XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembership:
    XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships:
    XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatus:
    XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironments:
    XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments:
    XAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResource:
    XAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceTagResource:
    XAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceUntagResource:
    XAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironment:
    XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentRouter,
  XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembership:
    XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipRouter,
})
