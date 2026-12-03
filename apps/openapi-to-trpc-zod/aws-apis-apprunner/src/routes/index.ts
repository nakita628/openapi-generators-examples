import { initTRPC } from '@trpc/server'
import { XAmzTargetAppRunnerAssociateCustomDomainRouter } from './x-amz-target-app-runner-associate-custom-domain'
import { XAmzTargetAppRunnerCreateAutoScalingConfigurationRouter } from './x-amz-target-app-runner-create-auto-scaling-configuration'
import { XAmzTargetAppRunnerCreateConnectionRouter } from './x-amz-target-app-runner-create-connection'
import { XAmzTargetAppRunnerCreateObservabilityConfigurationRouter } from './x-amz-target-app-runner-create-observability-configuration'
import { XAmzTargetAppRunnerCreateServiceRouter } from './x-amz-target-app-runner-create-service'
import { XAmzTargetAppRunnerCreateVpcConnectorRouter } from './x-amz-target-app-runner-create-vpc-connector'
import { XAmzTargetAppRunnerCreateVpcIngressConnectionRouter } from './x-amz-target-app-runner-create-vpc-ingress-connection'
import { XAmzTargetAppRunnerDeleteAutoScalingConfigurationRouter } from './x-amz-target-app-runner-delete-auto-scaling-configuration'
import { XAmzTargetAppRunnerDeleteConnectionRouter } from './x-amz-target-app-runner-delete-connection'
import { XAmzTargetAppRunnerDeleteObservabilityConfigurationRouter } from './x-amz-target-app-runner-delete-observability-configuration'
import { XAmzTargetAppRunnerDeleteServiceRouter } from './x-amz-target-app-runner-delete-service'
import { XAmzTargetAppRunnerDeleteVpcConnectorRouter } from './x-amz-target-app-runner-delete-vpc-connector'
import { XAmzTargetAppRunnerDeleteVpcIngressConnectionRouter } from './x-amz-target-app-runner-delete-vpc-ingress-connection'
import { XAmzTargetAppRunnerDescribeAutoScalingConfigurationRouter } from './x-amz-target-app-runner-describe-auto-scaling-configuration'
import { XAmzTargetAppRunnerDescribeCustomDomainsRouter } from './x-amz-target-app-runner-describe-custom-domains'
import { XAmzTargetAppRunnerDescribeObservabilityConfigurationRouter } from './x-amz-target-app-runner-describe-observability-configuration'
import { XAmzTargetAppRunnerDescribeServiceRouter } from './x-amz-target-app-runner-describe-service'
import { XAmzTargetAppRunnerDescribeVpcConnectorRouter } from './x-amz-target-app-runner-describe-vpc-connector'
import { XAmzTargetAppRunnerDescribeVpcIngressConnectionRouter } from './x-amz-target-app-runner-describe-vpc-ingress-connection'
import { XAmzTargetAppRunnerDisassociateCustomDomainRouter } from './x-amz-target-app-runner-disassociate-custom-domain'
import { XAmzTargetAppRunnerListAutoScalingConfigurationsRouter } from './x-amz-target-app-runner-list-auto-scaling-configurations'
import { XAmzTargetAppRunnerListConnectionsRouter } from './x-amz-target-app-runner-list-connections'
import { XAmzTargetAppRunnerListObservabilityConfigurationsRouter } from './x-amz-target-app-runner-list-observability-configurations'
import { XAmzTargetAppRunnerListOperationsRouter } from './x-amz-target-app-runner-list-operations'
import { XAmzTargetAppRunnerListServicesRouter } from './x-amz-target-app-runner-list-services'
import { XAmzTargetAppRunnerListTagsForResourceRouter } from './x-amz-target-app-runner-list-tags-for-resource'
import { XAmzTargetAppRunnerListVpcConnectorsRouter } from './x-amz-target-app-runner-list-vpc-connectors'
import { XAmzTargetAppRunnerListVpcIngressConnectionsRouter } from './x-amz-target-app-runner-list-vpc-ingress-connections'
import { XAmzTargetAppRunnerPauseServiceRouter } from './x-amz-target-app-runner-pause-service'
import { XAmzTargetAppRunnerResumeServiceRouter } from './x-amz-target-app-runner-resume-service'
import { XAmzTargetAppRunnerStartDeploymentRouter } from './x-amz-target-app-runner-start-deployment'
import { XAmzTargetAppRunnerTagResourceRouter } from './x-amz-target-app-runner-tag-resource'
import { XAmzTargetAppRunnerUntagResourceRouter } from './x-amz-target-app-runner-untag-resource'
import { XAmzTargetAppRunnerUpdateServiceRouter } from './x-amz-target-app-runner-update-service'
import { XAmzTargetAppRunnerUpdateVpcIngressConnectionRouter } from './x-amz-target-app-runner-update-vpc-ingress-connection'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAppRunnerAssociateCustomDomain: XAmzTargetAppRunnerAssociateCustomDomainRouter,
  XAmzTargetAppRunnerCreateAutoScalingConfiguration:
    XAmzTargetAppRunnerCreateAutoScalingConfigurationRouter,
  XAmzTargetAppRunnerCreateConnection: XAmzTargetAppRunnerCreateConnectionRouter,
  XAmzTargetAppRunnerCreateObservabilityConfiguration:
    XAmzTargetAppRunnerCreateObservabilityConfigurationRouter,
  XAmzTargetAppRunnerCreateService: XAmzTargetAppRunnerCreateServiceRouter,
  XAmzTargetAppRunnerCreateVpcConnector: XAmzTargetAppRunnerCreateVpcConnectorRouter,
  XAmzTargetAppRunnerCreateVpcIngressConnection:
    XAmzTargetAppRunnerCreateVpcIngressConnectionRouter,
  XAmzTargetAppRunnerDeleteAutoScalingConfiguration:
    XAmzTargetAppRunnerDeleteAutoScalingConfigurationRouter,
  XAmzTargetAppRunnerDeleteConnection: XAmzTargetAppRunnerDeleteConnectionRouter,
  XAmzTargetAppRunnerDeleteObservabilityConfiguration:
    XAmzTargetAppRunnerDeleteObservabilityConfigurationRouter,
  XAmzTargetAppRunnerDeleteService: XAmzTargetAppRunnerDeleteServiceRouter,
  XAmzTargetAppRunnerDeleteVpcConnector: XAmzTargetAppRunnerDeleteVpcConnectorRouter,
  XAmzTargetAppRunnerDeleteVpcIngressConnection:
    XAmzTargetAppRunnerDeleteVpcIngressConnectionRouter,
  XAmzTargetAppRunnerDescribeAutoScalingConfiguration:
    XAmzTargetAppRunnerDescribeAutoScalingConfigurationRouter,
  XAmzTargetAppRunnerDescribeCustomDomains: XAmzTargetAppRunnerDescribeCustomDomainsRouter,
  XAmzTargetAppRunnerDescribeObservabilityConfiguration:
    XAmzTargetAppRunnerDescribeObservabilityConfigurationRouter,
  XAmzTargetAppRunnerDescribeService: XAmzTargetAppRunnerDescribeServiceRouter,
  XAmzTargetAppRunnerDescribeVpcConnector: XAmzTargetAppRunnerDescribeVpcConnectorRouter,
  XAmzTargetAppRunnerDescribeVpcIngressConnection:
    XAmzTargetAppRunnerDescribeVpcIngressConnectionRouter,
  XAmzTargetAppRunnerDisassociateCustomDomain: XAmzTargetAppRunnerDisassociateCustomDomainRouter,
  XAmzTargetAppRunnerListAutoScalingConfigurations:
    XAmzTargetAppRunnerListAutoScalingConfigurationsRouter,
  XAmzTargetAppRunnerListConnections: XAmzTargetAppRunnerListConnectionsRouter,
  XAmzTargetAppRunnerListObservabilityConfigurations:
    XAmzTargetAppRunnerListObservabilityConfigurationsRouter,
  XAmzTargetAppRunnerListOperations: XAmzTargetAppRunnerListOperationsRouter,
  XAmzTargetAppRunnerListServices: XAmzTargetAppRunnerListServicesRouter,
  XAmzTargetAppRunnerListTagsForResource: XAmzTargetAppRunnerListTagsForResourceRouter,
  XAmzTargetAppRunnerListVpcConnectors: XAmzTargetAppRunnerListVpcConnectorsRouter,
  XAmzTargetAppRunnerListVpcIngressConnections: XAmzTargetAppRunnerListVpcIngressConnectionsRouter,
  XAmzTargetAppRunnerPauseService: XAmzTargetAppRunnerPauseServiceRouter,
  XAmzTargetAppRunnerResumeService: XAmzTargetAppRunnerResumeServiceRouter,
  XAmzTargetAppRunnerStartDeployment: XAmzTargetAppRunnerStartDeploymentRouter,
  XAmzTargetAppRunnerTagResource: XAmzTargetAppRunnerTagResourceRouter,
  XAmzTargetAppRunnerUntagResource: XAmzTargetAppRunnerUntagResourceRouter,
  XAmzTargetAppRunnerUpdateService: XAmzTargetAppRunnerUpdateServiceRouter,
  XAmzTargetAppRunnerUpdateVpcIngressConnection:
    XAmzTargetAppRunnerUpdateVpcIngressConnectionRouter,
})
