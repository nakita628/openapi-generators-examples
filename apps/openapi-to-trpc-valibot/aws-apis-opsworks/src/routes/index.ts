import { initTRPC } from '@trpc/server'
import { XAmzTargetOpsWorks20130218AssignInstanceRouter } from './x-amz-target-ops-works20130218-assign-instance'
import { XAmzTargetOpsWorks20130218AssignVolumeRouter } from './x-amz-target-ops-works20130218-assign-volume'
import { XAmzTargetOpsWorks20130218AssociateElasticIpRouter } from './x-amz-target-ops-works20130218-associate-elastic-ip'
import { XAmzTargetOpsWorks20130218AttachElasticLoadBalancerRouter } from './x-amz-target-ops-works20130218-attach-elastic-load-balancer'
import { XAmzTargetOpsWorks20130218CloneStackRouter } from './x-amz-target-ops-works20130218-clone-stack'
import { XAmzTargetOpsWorks20130218CreateAppRouter } from './x-amz-target-ops-works20130218-create-app'
import { XAmzTargetOpsWorks20130218CreateDeploymentRouter } from './x-amz-target-ops-works20130218-create-deployment'
import { XAmzTargetOpsWorks20130218CreateInstanceRouter } from './x-amz-target-ops-works20130218-create-instance'
import { XAmzTargetOpsWorks20130218CreateLayerRouter } from './x-amz-target-ops-works20130218-create-layer'
import { XAmzTargetOpsWorks20130218CreateStackRouter } from './x-amz-target-ops-works20130218-create-stack'
import { XAmzTargetOpsWorks20130218CreateUserProfileRouter } from './x-amz-target-ops-works20130218-create-user-profile'
import { XAmzTargetOpsWorks20130218DeleteAppRouter } from './x-amz-target-ops-works20130218-delete-app'
import { XAmzTargetOpsWorks20130218DeleteInstanceRouter } from './x-amz-target-ops-works20130218-delete-instance'
import { XAmzTargetOpsWorks20130218DeleteLayerRouter } from './x-amz-target-ops-works20130218-delete-layer'
import { XAmzTargetOpsWorks20130218DeleteStackRouter } from './x-amz-target-ops-works20130218-delete-stack'
import { XAmzTargetOpsWorks20130218DeleteUserProfileRouter } from './x-amz-target-ops-works20130218-delete-user-profile'
import { XAmzTargetOpsWorks20130218DeregisterEcsClusterRouter } from './x-amz-target-ops-works20130218-deregister-ecs-cluster'
import { XAmzTargetOpsWorks20130218DeregisterElasticIpRouter } from './x-amz-target-ops-works20130218-deregister-elastic-ip'
import { XAmzTargetOpsWorks20130218DeregisterInstanceRouter } from './x-amz-target-ops-works20130218-deregister-instance'
import { XAmzTargetOpsWorks20130218DeregisterRdsDbInstanceRouter } from './x-amz-target-ops-works20130218-deregister-rds-db-instance'
import { XAmzTargetOpsWorks20130218DeregisterVolumeRouter } from './x-amz-target-ops-works20130218-deregister-volume'
import { XAmzTargetOpsWorks20130218DescribeAgentVersionsRouter } from './x-amz-target-ops-works20130218-describe-agent-versions'
import { XAmzTargetOpsWorks20130218DescribeAppsRouter } from './x-amz-target-ops-works20130218-describe-apps'
import { XAmzTargetOpsWorks20130218DescribeCommandsRouter } from './x-amz-target-ops-works20130218-describe-commands'
import { XAmzTargetOpsWorks20130218DescribeDeploymentsRouter } from './x-amz-target-ops-works20130218-describe-deployments'
import { XAmzTargetOpsWorks20130218DescribeEcsClustersRouter } from './x-amz-target-ops-works20130218-describe-ecs-clusters'
import { XAmzTargetOpsWorks20130218DescribeElasticIpsRouter } from './x-amz-target-ops-works20130218-describe-elastic-ips'
import { XAmzTargetOpsWorks20130218DescribeElasticLoadBalancersRouter } from './x-amz-target-ops-works20130218-describe-elastic-load-balancers'
import { XAmzTargetOpsWorks20130218DescribeInstancesRouter } from './x-amz-target-ops-works20130218-describe-instances'
import { XAmzTargetOpsWorks20130218DescribeLayersRouter } from './x-amz-target-ops-works20130218-describe-layers'
import { XAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingRouter } from './x-amz-target-ops-works20130218-describe-load-based-auto-scaling'
import { XAmzTargetOpsWorks20130218DescribeMyUserProfileRouter } from './x-amz-target-ops-works20130218-describe-my-user-profile'
import { XAmzTargetOpsWorks20130218DescribeOperatingSystemsRouter } from './x-amz-target-ops-works20130218-describe-operating-systems'
import { XAmzTargetOpsWorks20130218DescribePermissionsRouter } from './x-amz-target-ops-works20130218-describe-permissions'
import { XAmzTargetOpsWorks20130218DescribeRaidArraysRouter } from './x-amz-target-ops-works20130218-describe-raid-arrays'
import { XAmzTargetOpsWorks20130218DescribeRdsDbInstancesRouter } from './x-amz-target-ops-works20130218-describe-rds-db-instances'
import { XAmzTargetOpsWorks20130218DescribeServiceErrorsRouter } from './x-amz-target-ops-works20130218-describe-service-errors'
import { XAmzTargetOpsWorks20130218DescribeStackProvisioningParametersRouter } from './x-amz-target-ops-works20130218-describe-stack-provisioning-parameters'
import { XAmzTargetOpsWorks20130218DescribeStackSummaryRouter } from './x-amz-target-ops-works20130218-describe-stack-summary'
import { XAmzTargetOpsWorks20130218DescribeStacksRouter } from './x-amz-target-ops-works20130218-describe-stacks'
import { XAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingRouter } from './x-amz-target-ops-works20130218-describe-time-based-auto-scaling'
import { XAmzTargetOpsWorks20130218DescribeUserProfilesRouter } from './x-amz-target-ops-works20130218-describe-user-profiles'
import { XAmzTargetOpsWorks20130218DescribeVolumesRouter } from './x-amz-target-ops-works20130218-describe-volumes'
import { XAmzTargetOpsWorks20130218DetachElasticLoadBalancerRouter } from './x-amz-target-ops-works20130218-detach-elastic-load-balancer'
import { XAmzTargetOpsWorks20130218DisassociateElasticIpRouter } from './x-amz-target-ops-works20130218-disassociate-elastic-ip'
import { XAmzTargetOpsWorks20130218GetHostnameSuggestionRouter } from './x-amz-target-ops-works20130218-get-hostname-suggestion'
import { XAmzTargetOpsWorks20130218GrantAccessRouter } from './x-amz-target-ops-works20130218-grant-access'
import { XAmzTargetOpsWorks20130218ListTagsRouter } from './x-amz-target-ops-works20130218-list-tags'
import { XAmzTargetOpsWorks20130218RebootInstanceRouter } from './x-amz-target-ops-works20130218-reboot-instance'
import { XAmzTargetOpsWorks20130218RegisterEcsClusterRouter } from './x-amz-target-ops-works20130218-register-ecs-cluster'
import { XAmzTargetOpsWorks20130218RegisterElasticIpRouter } from './x-amz-target-ops-works20130218-register-elastic-ip'
import { XAmzTargetOpsWorks20130218RegisterInstanceRouter } from './x-amz-target-ops-works20130218-register-instance'
import { XAmzTargetOpsWorks20130218RegisterRdsDbInstanceRouter } from './x-amz-target-ops-works20130218-register-rds-db-instance'
import { XAmzTargetOpsWorks20130218RegisterVolumeRouter } from './x-amz-target-ops-works20130218-register-volume'
import { XAmzTargetOpsWorks20130218SetLoadBasedAutoScalingRouter } from './x-amz-target-ops-works20130218-set-load-based-auto-scaling'
import { XAmzTargetOpsWorks20130218SetPermissionRouter } from './x-amz-target-ops-works20130218-set-permission'
import { XAmzTargetOpsWorks20130218SetTimeBasedAutoScalingRouter } from './x-amz-target-ops-works20130218-set-time-based-auto-scaling'
import { XAmzTargetOpsWorks20130218StartInstanceRouter } from './x-amz-target-ops-works20130218-start-instance'
import { XAmzTargetOpsWorks20130218StartStackRouter } from './x-amz-target-ops-works20130218-start-stack'
import { XAmzTargetOpsWorks20130218StopInstanceRouter } from './x-amz-target-ops-works20130218-stop-instance'
import { XAmzTargetOpsWorks20130218StopStackRouter } from './x-amz-target-ops-works20130218-stop-stack'
import { XAmzTargetOpsWorks20130218TagResourceRouter } from './x-amz-target-ops-works20130218-tag-resource'
import { XAmzTargetOpsWorks20130218UnassignInstanceRouter } from './x-amz-target-ops-works20130218-unassign-instance'
import { XAmzTargetOpsWorks20130218UnassignVolumeRouter } from './x-amz-target-ops-works20130218-unassign-volume'
import { XAmzTargetOpsWorks20130218UntagResourceRouter } from './x-amz-target-ops-works20130218-untag-resource'
import { XAmzTargetOpsWorks20130218UpdateAppRouter } from './x-amz-target-ops-works20130218-update-app'
import { XAmzTargetOpsWorks20130218UpdateElasticIpRouter } from './x-amz-target-ops-works20130218-update-elastic-ip'
import { XAmzTargetOpsWorks20130218UpdateInstanceRouter } from './x-amz-target-ops-works20130218-update-instance'
import { XAmzTargetOpsWorks20130218UpdateLayerRouter } from './x-amz-target-ops-works20130218-update-layer'
import { XAmzTargetOpsWorks20130218UpdateMyUserProfileRouter } from './x-amz-target-ops-works20130218-update-my-user-profile'
import { XAmzTargetOpsWorks20130218UpdateRdsDbInstanceRouter } from './x-amz-target-ops-works20130218-update-rds-db-instance'
import { XAmzTargetOpsWorks20130218UpdateStackRouter } from './x-amz-target-ops-works20130218-update-stack'
import { XAmzTargetOpsWorks20130218UpdateUserProfileRouter } from './x-amz-target-ops-works20130218-update-user-profile'
import { XAmzTargetOpsWorks20130218UpdateVolumeRouter } from './x-amz-target-ops-works20130218-update-volume'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetOpsWorks20130218AssignInstance: XAmzTargetOpsWorks20130218AssignInstanceRouter,
  XAmzTargetOpsWorks20130218AssignVolume: XAmzTargetOpsWorks20130218AssignVolumeRouter,
  XAmzTargetOpsWorks20130218AssociateElasticIp: XAmzTargetOpsWorks20130218AssociateElasticIpRouter,
  XAmzTargetOpsWorks20130218AttachElasticLoadBalancer:
    XAmzTargetOpsWorks20130218AttachElasticLoadBalancerRouter,
  XAmzTargetOpsWorks20130218CloneStack: XAmzTargetOpsWorks20130218CloneStackRouter,
  XAmzTargetOpsWorks20130218CreateApp: XAmzTargetOpsWorks20130218CreateAppRouter,
  XAmzTargetOpsWorks20130218CreateDeployment: XAmzTargetOpsWorks20130218CreateDeploymentRouter,
  XAmzTargetOpsWorks20130218CreateInstance: XAmzTargetOpsWorks20130218CreateInstanceRouter,
  XAmzTargetOpsWorks20130218CreateLayer: XAmzTargetOpsWorks20130218CreateLayerRouter,
  XAmzTargetOpsWorks20130218CreateStack: XAmzTargetOpsWorks20130218CreateStackRouter,
  XAmzTargetOpsWorks20130218CreateUserProfile: XAmzTargetOpsWorks20130218CreateUserProfileRouter,
  XAmzTargetOpsWorks20130218DeleteApp: XAmzTargetOpsWorks20130218DeleteAppRouter,
  XAmzTargetOpsWorks20130218DeleteInstance: XAmzTargetOpsWorks20130218DeleteInstanceRouter,
  XAmzTargetOpsWorks20130218DeleteLayer: XAmzTargetOpsWorks20130218DeleteLayerRouter,
  XAmzTargetOpsWorks20130218DeleteStack: XAmzTargetOpsWorks20130218DeleteStackRouter,
  XAmzTargetOpsWorks20130218DeleteUserProfile: XAmzTargetOpsWorks20130218DeleteUserProfileRouter,
  XAmzTargetOpsWorks20130218DeregisterEcsCluster:
    XAmzTargetOpsWorks20130218DeregisterEcsClusterRouter,
  XAmzTargetOpsWorks20130218DeregisterElasticIp:
    XAmzTargetOpsWorks20130218DeregisterElasticIpRouter,
  XAmzTargetOpsWorks20130218DeregisterInstance: XAmzTargetOpsWorks20130218DeregisterInstanceRouter,
  XAmzTargetOpsWorks20130218DeregisterRdsDbInstance:
    XAmzTargetOpsWorks20130218DeregisterRdsDbInstanceRouter,
  XAmzTargetOpsWorks20130218DeregisterVolume: XAmzTargetOpsWorks20130218DeregisterVolumeRouter,
  XAmzTargetOpsWorks20130218DescribeAgentVersions:
    XAmzTargetOpsWorks20130218DescribeAgentVersionsRouter,
  XAmzTargetOpsWorks20130218DescribeApps: XAmzTargetOpsWorks20130218DescribeAppsRouter,
  XAmzTargetOpsWorks20130218DescribeCommands: XAmzTargetOpsWorks20130218DescribeCommandsRouter,
  XAmzTargetOpsWorks20130218DescribeDeployments:
    XAmzTargetOpsWorks20130218DescribeDeploymentsRouter,
  XAmzTargetOpsWorks20130218DescribeEcsClusters:
    XAmzTargetOpsWorks20130218DescribeEcsClustersRouter,
  XAmzTargetOpsWorks20130218DescribeElasticIps: XAmzTargetOpsWorks20130218DescribeElasticIpsRouter,
  XAmzTargetOpsWorks20130218DescribeElasticLoadBalancers:
    XAmzTargetOpsWorks20130218DescribeElasticLoadBalancersRouter,
  XAmzTargetOpsWorks20130218DescribeInstances: XAmzTargetOpsWorks20130218DescribeInstancesRouter,
  XAmzTargetOpsWorks20130218DescribeLayers: XAmzTargetOpsWorks20130218DescribeLayersRouter,
  XAmzTargetOpsWorks20130218DescribeLoadBasedAutoScaling:
    XAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingRouter,
  XAmzTargetOpsWorks20130218DescribeMyUserProfile:
    XAmzTargetOpsWorks20130218DescribeMyUserProfileRouter,
  XAmzTargetOpsWorks20130218DescribeOperatingSystems:
    XAmzTargetOpsWorks20130218DescribeOperatingSystemsRouter,
  XAmzTargetOpsWorks20130218DescribePermissions:
    XAmzTargetOpsWorks20130218DescribePermissionsRouter,
  XAmzTargetOpsWorks20130218DescribeRaidArrays: XAmzTargetOpsWorks20130218DescribeRaidArraysRouter,
  XAmzTargetOpsWorks20130218DescribeRdsDbInstances:
    XAmzTargetOpsWorks20130218DescribeRdsDbInstancesRouter,
  XAmzTargetOpsWorks20130218DescribeServiceErrors:
    XAmzTargetOpsWorks20130218DescribeServiceErrorsRouter,
  XAmzTargetOpsWorks20130218DescribeStackProvisioningParameters:
    XAmzTargetOpsWorks20130218DescribeStackProvisioningParametersRouter,
  XAmzTargetOpsWorks20130218DescribeStackSummary:
    XAmzTargetOpsWorks20130218DescribeStackSummaryRouter,
  XAmzTargetOpsWorks20130218DescribeStacks: XAmzTargetOpsWorks20130218DescribeStacksRouter,
  XAmzTargetOpsWorks20130218DescribeTimeBasedAutoScaling:
    XAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingRouter,
  XAmzTargetOpsWorks20130218DescribeUserProfiles:
    XAmzTargetOpsWorks20130218DescribeUserProfilesRouter,
  XAmzTargetOpsWorks20130218DescribeVolumes: XAmzTargetOpsWorks20130218DescribeVolumesRouter,
  XAmzTargetOpsWorks20130218DetachElasticLoadBalancer:
    XAmzTargetOpsWorks20130218DetachElasticLoadBalancerRouter,
  XAmzTargetOpsWorks20130218DisassociateElasticIp:
    XAmzTargetOpsWorks20130218DisassociateElasticIpRouter,
  XAmzTargetOpsWorks20130218GetHostnameSuggestion:
    XAmzTargetOpsWorks20130218GetHostnameSuggestionRouter,
  XAmzTargetOpsWorks20130218GrantAccess: XAmzTargetOpsWorks20130218GrantAccessRouter,
  XAmzTargetOpsWorks20130218ListTags: XAmzTargetOpsWorks20130218ListTagsRouter,
  XAmzTargetOpsWorks20130218RebootInstance: XAmzTargetOpsWorks20130218RebootInstanceRouter,
  XAmzTargetOpsWorks20130218RegisterEcsCluster: XAmzTargetOpsWorks20130218RegisterEcsClusterRouter,
  XAmzTargetOpsWorks20130218RegisterElasticIp: XAmzTargetOpsWorks20130218RegisterElasticIpRouter,
  XAmzTargetOpsWorks20130218RegisterInstance: XAmzTargetOpsWorks20130218RegisterInstanceRouter,
  XAmzTargetOpsWorks20130218RegisterRdsDbInstance:
    XAmzTargetOpsWorks20130218RegisterRdsDbInstanceRouter,
  XAmzTargetOpsWorks20130218RegisterVolume: XAmzTargetOpsWorks20130218RegisterVolumeRouter,
  XAmzTargetOpsWorks20130218SetLoadBasedAutoScaling:
    XAmzTargetOpsWorks20130218SetLoadBasedAutoScalingRouter,
  XAmzTargetOpsWorks20130218SetPermission: XAmzTargetOpsWorks20130218SetPermissionRouter,
  XAmzTargetOpsWorks20130218SetTimeBasedAutoScaling:
    XAmzTargetOpsWorks20130218SetTimeBasedAutoScalingRouter,
  XAmzTargetOpsWorks20130218StartInstance: XAmzTargetOpsWorks20130218StartInstanceRouter,
  XAmzTargetOpsWorks20130218StartStack: XAmzTargetOpsWorks20130218StartStackRouter,
  XAmzTargetOpsWorks20130218StopInstance: XAmzTargetOpsWorks20130218StopInstanceRouter,
  XAmzTargetOpsWorks20130218StopStack: XAmzTargetOpsWorks20130218StopStackRouter,
  XAmzTargetOpsWorks20130218TagResource: XAmzTargetOpsWorks20130218TagResourceRouter,
  XAmzTargetOpsWorks20130218UnassignInstance: XAmzTargetOpsWorks20130218UnassignInstanceRouter,
  XAmzTargetOpsWorks20130218UnassignVolume: XAmzTargetOpsWorks20130218UnassignVolumeRouter,
  XAmzTargetOpsWorks20130218UntagResource: XAmzTargetOpsWorks20130218UntagResourceRouter,
  XAmzTargetOpsWorks20130218UpdateApp: XAmzTargetOpsWorks20130218UpdateAppRouter,
  XAmzTargetOpsWorks20130218UpdateElasticIp: XAmzTargetOpsWorks20130218UpdateElasticIpRouter,
  XAmzTargetOpsWorks20130218UpdateInstance: XAmzTargetOpsWorks20130218UpdateInstanceRouter,
  XAmzTargetOpsWorks20130218UpdateLayer: XAmzTargetOpsWorks20130218UpdateLayerRouter,
  XAmzTargetOpsWorks20130218UpdateMyUserProfile:
    XAmzTargetOpsWorks20130218UpdateMyUserProfileRouter,
  XAmzTargetOpsWorks20130218UpdateRdsDbInstance:
    XAmzTargetOpsWorks20130218UpdateRdsDbInstanceRouter,
  XAmzTargetOpsWorks20130218UpdateStack: XAmzTargetOpsWorks20130218UpdateStackRouter,
  XAmzTargetOpsWorks20130218UpdateUserProfile: XAmzTargetOpsWorks20130218UpdateUserProfileRouter,
  XAmzTargetOpsWorks20130218UpdateVolume: XAmzTargetOpsWorks20130218UpdateVolumeRouter,
})
