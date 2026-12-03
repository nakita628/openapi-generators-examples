import { initTRPC } from '@trpc/server'
import { XAmzTargetGameLiftAcceptMatchRouter } from './x-amz-target-game-lift-accept-match'
import { XAmzTargetGameLiftClaimGameServerRouter } from './x-amz-target-game-lift-claim-game-server'
import { XAmzTargetGameLiftCreateAliasRouter } from './x-amz-target-game-lift-create-alias'
import { XAmzTargetGameLiftCreateBuildRouter } from './x-amz-target-game-lift-create-build'
import { XAmzTargetGameLiftCreateFleetRouter } from './x-amz-target-game-lift-create-fleet'
import { XAmzTargetGameLiftCreateFleetLocationsRouter } from './x-amz-target-game-lift-create-fleet-locations'
import { XAmzTargetGameLiftCreateGameServerGroupRouter } from './x-amz-target-game-lift-create-game-server-group'
import { XAmzTargetGameLiftCreateGameSessionRouter } from './x-amz-target-game-lift-create-game-session'
import { XAmzTargetGameLiftCreateGameSessionQueueRouter } from './x-amz-target-game-lift-create-game-session-queue'
import { XAmzTargetGameLiftCreateLocationRouter } from './x-amz-target-game-lift-create-location'
import { XAmzTargetGameLiftCreateMatchmakingConfigurationRouter } from './x-amz-target-game-lift-create-matchmaking-configuration'
import { XAmzTargetGameLiftCreateMatchmakingRuleSetRouter } from './x-amz-target-game-lift-create-matchmaking-rule-set'
import { XAmzTargetGameLiftCreatePlayerSessionRouter } from './x-amz-target-game-lift-create-player-session'
import { XAmzTargetGameLiftCreatePlayerSessionsRouter } from './x-amz-target-game-lift-create-player-sessions'
import { XAmzTargetGameLiftCreateScriptRouter } from './x-amz-target-game-lift-create-script'
import { XAmzTargetGameLiftCreateVpcPeeringAuthorizationRouter } from './x-amz-target-game-lift-create-vpc-peering-authorization'
import { XAmzTargetGameLiftCreateVpcPeeringConnectionRouter } from './x-amz-target-game-lift-create-vpc-peering-connection'
import { XAmzTargetGameLiftDeleteAliasRouter } from './x-amz-target-game-lift-delete-alias'
import { XAmzTargetGameLiftDeleteBuildRouter } from './x-amz-target-game-lift-delete-build'
import { XAmzTargetGameLiftDeleteFleetRouter } from './x-amz-target-game-lift-delete-fleet'
import { XAmzTargetGameLiftDeleteFleetLocationsRouter } from './x-amz-target-game-lift-delete-fleet-locations'
import { XAmzTargetGameLiftDeleteGameServerGroupRouter } from './x-amz-target-game-lift-delete-game-server-group'
import { XAmzTargetGameLiftDeleteGameSessionQueueRouter } from './x-amz-target-game-lift-delete-game-session-queue'
import { XAmzTargetGameLiftDeleteLocationRouter } from './x-amz-target-game-lift-delete-location'
import { XAmzTargetGameLiftDeleteMatchmakingConfigurationRouter } from './x-amz-target-game-lift-delete-matchmaking-configuration'
import { XAmzTargetGameLiftDeleteMatchmakingRuleSetRouter } from './x-amz-target-game-lift-delete-matchmaking-rule-set'
import { XAmzTargetGameLiftDeleteScalingPolicyRouter } from './x-amz-target-game-lift-delete-scaling-policy'
import { XAmzTargetGameLiftDeleteScriptRouter } from './x-amz-target-game-lift-delete-script'
import { XAmzTargetGameLiftDeleteVpcPeeringAuthorizationRouter } from './x-amz-target-game-lift-delete-vpc-peering-authorization'
import { XAmzTargetGameLiftDeleteVpcPeeringConnectionRouter } from './x-amz-target-game-lift-delete-vpc-peering-connection'
import { XAmzTargetGameLiftDeregisterComputeRouter } from './x-amz-target-game-lift-deregister-compute'
import { XAmzTargetGameLiftDeregisterGameServerRouter } from './x-amz-target-game-lift-deregister-game-server'
import { XAmzTargetGameLiftDescribeAliasRouter } from './x-amz-target-game-lift-describe-alias'
import { XAmzTargetGameLiftDescribeBuildRouter } from './x-amz-target-game-lift-describe-build'
import { XAmzTargetGameLiftDescribeComputeRouter } from './x-amz-target-game-lift-describe-compute'
import { XAmzTargetGameLiftDescribeEC2InstanceLimitsRouter } from './x-amz-target-game-lift-describe-ec2-instance-limits'
import { XAmzTargetGameLiftDescribeFleetAttributesRouter } from './x-amz-target-game-lift-describe-fleet-attributes'
import { XAmzTargetGameLiftDescribeFleetCapacityRouter } from './x-amz-target-game-lift-describe-fleet-capacity'
import { XAmzTargetGameLiftDescribeFleetEventsRouter } from './x-amz-target-game-lift-describe-fleet-events'
import { XAmzTargetGameLiftDescribeFleetLocationAttributesRouter } from './x-amz-target-game-lift-describe-fleet-location-attributes'
import { XAmzTargetGameLiftDescribeFleetLocationCapacityRouter } from './x-amz-target-game-lift-describe-fleet-location-capacity'
import { XAmzTargetGameLiftDescribeFleetLocationUtilizationRouter } from './x-amz-target-game-lift-describe-fleet-location-utilization'
import { XAmzTargetGameLiftDescribeFleetPortSettingsRouter } from './x-amz-target-game-lift-describe-fleet-port-settings'
import { XAmzTargetGameLiftDescribeFleetUtilizationRouter } from './x-amz-target-game-lift-describe-fleet-utilization'
import { XAmzTargetGameLiftDescribeGameServerRouter } from './x-amz-target-game-lift-describe-game-server'
import { XAmzTargetGameLiftDescribeGameServerGroupRouter } from './x-amz-target-game-lift-describe-game-server-group'
import { XAmzTargetGameLiftDescribeGameServerInstancesRouter } from './x-amz-target-game-lift-describe-game-server-instances'
import { XAmzTargetGameLiftDescribeGameSessionDetailsRouter } from './x-amz-target-game-lift-describe-game-session-details'
import { XAmzTargetGameLiftDescribeGameSessionPlacementRouter } from './x-amz-target-game-lift-describe-game-session-placement'
import { XAmzTargetGameLiftDescribeGameSessionQueuesRouter } from './x-amz-target-game-lift-describe-game-session-queues'
import { XAmzTargetGameLiftDescribeGameSessionsRouter } from './x-amz-target-game-lift-describe-game-sessions'
import { XAmzTargetGameLiftDescribeInstancesRouter } from './x-amz-target-game-lift-describe-instances'
import { XAmzTargetGameLiftDescribeMatchmakingRouter } from './x-amz-target-game-lift-describe-matchmaking'
import { XAmzTargetGameLiftDescribeMatchmakingConfigurationsRouter } from './x-amz-target-game-lift-describe-matchmaking-configurations'
import { XAmzTargetGameLiftDescribeMatchmakingRuleSetsRouter } from './x-amz-target-game-lift-describe-matchmaking-rule-sets'
import { XAmzTargetGameLiftDescribePlayerSessionsRouter } from './x-amz-target-game-lift-describe-player-sessions'
import { XAmzTargetGameLiftDescribeRuntimeConfigurationRouter } from './x-amz-target-game-lift-describe-runtime-configuration'
import { XAmzTargetGameLiftDescribeScalingPoliciesRouter } from './x-amz-target-game-lift-describe-scaling-policies'
import { XAmzTargetGameLiftDescribeScriptRouter } from './x-amz-target-game-lift-describe-script'
import { XAmzTargetGameLiftDescribeVpcPeeringAuthorizationsRouter } from './x-amz-target-game-lift-describe-vpc-peering-authorizations'
import { XAmzTargetGameLiftDescribeVpcPeeringConnectionsRouter } from './x-amz-target-game-lift-describe-vpc-peering-connections'
import { XAmzTargetGameLiftGetComputeAccessRouter } from './x-amz-target-game-lift-get-compute-access'
import { XAmzTargetGameLiftGetComputeAuthTokenRouter } from './x-amz-target-game-lift-get-compute-auth-token'
import { XAmzTargetGameLiftGetGameSessionLogUrlRouter } from './x-amz-target-game-lift-get-game-session-log-url'
import { XAmzTargetGameLiftGetInstanceAccessRouter } from './x-amz-target-game-lift-get-instance-access'
import { XAmzTargetGameLiftListAliasesRouter } from './x-amz-target-game-lift-list-aliases'
import { XAmzTargetGameLiftListBuildsRouter } from './x-amz-target-game-lift-list-builds'
import { XAmzTargetGameLiftListComputeRouter } from './x-amz-target-game-lift-list-compute'
import { XAmzTargetGameLiftListFleetsRouter } from './x-amz-target-game-lift-list-fleets'
import { XAmzTargetGameLiftListGameServerGroupsRouter } from './x-amz-target-game-lift-list-game-server-groups'
import { XAmzTargetGameLiftListGameServersRouter } from './x-amz-target-game-lift-list-game-servers'
import { XAmzTargetGameLiftListLocationsRouter } from './x-amz-target-game-lift-list-locations'
import { XAmzTargetGameLiftListScriptsRouter } from './x-amz-target-game-lift-list-scripts'
import { XAmzTargetGameLiftListTagsForResourceRouter } from './x-amz-target-game-lift-list-tags-for-resource'
import { XAmzTargetGameLiftPutScalingPolicyRouter } from './x-amz-target-game-lift-put-scaling-policy'
import { XAmzTargetGameLiftRegisterComputeRouter } from './x-amz-target-game-lift-register-compute'
import { XAmzTargetGameLiftRegisterGameServerRouter } from './x-amz-target-game-lift-register-game-server'
import { XAmzTargetGameLiftRequestUploadCredentialsRouter } from './x-amz-target-game-lift-request-upload-credentials'
import { XAmzTargetGameLiftResolveAliasRouter } from './x-amz-target-game-lift-resolve-alias'
import { XAmzTargetGameLiftResumeGameServerGroupRouter } from './x-amz-target-game-lift-resume-game-server-group'
import { XAmzTargetGameLiftSearchGameSessionsRouter } from './x-amz-target-game-lift-search-game-sessions'
import { XAmzTargetGameLiftStartFleetActionsRouter } from './x-amz-target-game-lift-start-fleet-actions'
import { XAmzTargetGameLiftStartGameSessionPlacementRouter } from './x-amz-target-game-lift-start-game-session-placement'
import { XAmzTargetGameLiftStartMatchBackfillRouter } from './x-amz-target-game-lift-start-match-backfill'
import { XAmzTargetGameLiftStartMatchmakingRouter } from './x-amz-target-game-lift-start-matchmaking'
import { XAmzTargetGameLiftStopFleetActionsRouter } from './x-amz-target-game-lift-stop-fleet-actions'
import { XAmzTargetGameLiftStopGameSessionPlacementRouter } from './x-amz-target-game-lift-stop-game-session-placement'
import { XAmzTargetGameLiftStopMatchmakingRouter } from './x-amz-target-game-lift-stop-matchmaking'
import { XAmzTargetGameLiftSuspendGameServerGroupRouter } from './x-amz-target-game-lift-suspend-game-server-group'
import { XAmzTargetGameLiftTagResourceRouter } from './x-amz-target-game-lift-tag-resource'
import { XAmzTargetGameLiftUntagResourceRouter } from './x-amz-target-game-lift-untag-resource'
import { XAmzTargetGameLiftUpdateAliasRouter } from './x-amz-target-game-lift-update-alias'
import { XAmzTargetGameLiftUpdateBuildRouter } from './x-amz-target-game-lift-update-build'
import { XAmzTargetGameLiftUpdateFleetAttributesRouter } from './x-amz-target-game-lift-update-fleet-attributes'
import { XAmzTargetGameLiftUpdateFleetCapacityRouter } from './x-amz-target-game-lift-update-fleet-capacity'
import { XAmzTargetGameLiftUpdateFleetPortSettingsRouter } from './x-amz-target-game-lift-update-fleet-port-settings'
import { XAmzTargetGameLiftUpdateGameServerRouter } from './x-amz-target-game-lift-update-game-server'
import { XAmzTargetGameLiftUpdateGameServerGroupRouter } from './x-amz-target-game-lift-update-game-server-group'
import { XAmzTargetGameLiftUpdateGameSessionRouter } from './x-amz-target-game-lift-update-game-session'
import { XAmzTargetGameLiftUpdateGameSessionQueueRouter } from './x-amz-target-game-lift-update-game-session-queue'
import { XAmzTargetGameLiftUpdateMatchmakingConfigurationRouter } from './x-amz-target-game-lift-update-matchmaking-configuration'
import { XAmzTargetGameLiftUpdateRuntimeConfigurationRouter } from './x-amz-target-game-lift-update-runtime-configuration'
import { XAmzTargetGameLiftUpdateScriptRouter } from './x-amz-target-game-lift-update-script'
import { XAmzTargetGameLiftValidateMatchmakingRuleSetRouter } from './x-amz-target-game-lift-validate-matchmaking-rule-set'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetGameLiftAcceptMatch: XAmzTargetGameLiftAcceptMatchRouter,
  XAmzTargetGameLiftClaimGameServer: XAmzTargetGameLiftClaimGameServerRouter,
  XAmzTargetGameLiftCreateAlias: XAmzTargetGameLiftCreateAliasRouter,
  XAmzTargetGameLiftCreateBuild: XAmzTargetGameLiftCreateBuildRouter,
  XAmzTargetGameLiftCreateFleet: XAmzTargetGameLiftCreateFleetRouter,
  XAmzTargetGameLiftCreateFleetLocations: XAmzTargetGameLiftCreateFleetLocationsRouter,
  XAmzTargetGameLiftCreateGameServerGroup: XAmzTargetGameLiftCreateGameServerGroupRouter,
  XAmzTargetGameLiftCreateGameSession: XAmzTargetGameLiftCreateGameSessionRouter,
  XAmzTargetGameLiftCreateGameSessionQueue: XAmzTargetGameLiftCreateGameSessionQueueRouter,
  XAmzTargetGameLiftCreateLocation: XAmzTargetGameLiftCreateLocationRouter,
  XAmzTargetGameLiftCreateMatchmakingConfiguration:
    XAmzTargetGameLiftCreateMatchmakingConfigurationRouter,
  XAmzTargetGameLiftCreateMatchmakingRuleSet: XAmzTargetGameLiftCreateMatchmakingRuleSetRouter,
  XAmzTargetGameLiftCreatePlayerSession: XAmzTargetGameLiftCreatePlayerSessionRouter,
  XAmzTargetGameLiftCreatePlayerSessions: XAmzTargetGameLiftCreatePlayerSessionsRouter,
  XAmzTargetGameLiftCreateScript: XAmzTargetGameLiftCreateScriptRouter,
  XAmzTargetGameLiftCreateVpcPeeringAuthorization:
    XAmzTargetGameLiftCreateVpcPeeringAuthorizationRouter,
  XAmzTargetGameLiftCreateVpcPeeringConnection: XAmzTargetGameLiftCreateVpcPeeringConnectionRouter,
  XAmzTargetGameLiftDeleteAlias: XAmzTargetGameLiftDeleteAliasRouter,
  XAmzTargetGameLiftDeleteBuild: XAmzTargetGameLiftDeleteBuildRouter,
  XAmzTargetGameLiftDeleteFleet: XAmzTargetGameLiftDeleteFleetRouter,
  XAmzTargetGameLiftDeleteFleetLocations: XAmzTargetGameLiftDeleteFleetLocationsRouter,
  XAmzTargetGameLiftDeleteGameServerGroup: XAmzTargetGameLiftDeleteGameServerGroupRouter,
  XAmzTargetGameLiftDeleteGameSessionQueue: XAmzTargetGameLiftDeleteGameSessionQueueRouter,
  XAmzTargetGameLiftDeleteLocation: XAmzTargetGameLiftDeleteLocationRouter,
  XAmzTargetGameLiftDeleteMatchmakingConfiguration:
    XAmzTargetGameLiftDeleteMatchmakingConfigurationRouter,
  XAmzTargetGameLiftDeleteMatchmakingRuleSet: XAmzTargetGameLiftDeleteMatchmakingRuleSetRouter,
  XAmzTargetGameLiftDeleteScalingPolicy: XAmzTargetGameLiftDeleteScalingPolicyRouter,
  XAmzTargetGameLiftDeleteScript: XAmzTargetGameLiftDeleteScriptRouter,
  XAmzTargetGameLiftDeleteVpcPeeringAuthorization:
    XAmzTargetGameLiftDeleteVpcPeeringAuthorizationRouter,
  XAmzTargetGameLiftDeleteVpcPeeringConnection: XAmzTargetGameLiftDeleteVpcPeeringConnectionRouter,
  XAmzTargetGameLiftDeregisterCompute: XAmzTargetGameLiftDeregisterComputeRouter,
  XAmzTargetGameLiftDeregisterGameServer: XAmzTargetGameLiftDeregisterGameServerRouter,
  XAmzTargetGameLiftDescribeAlias: XAmzTargetGameLiftDescribeAliasRouter,
  XAmzTargetGameLiftDescribeBuild: XAmzTargetGameLiftDescribeBuildRouter,
  XAmzTargetGameLiftDescribeCompute: XAmzTargetGameLiftDescribeComputeRouter,
  XAmzTargetGameLiftDescribeEC2InstanceLimits: XAmzTargetGameLiftDescribeEC2InstanceLimitsRouter,
  XAmzTargetGameLiftDescribeFleetAttributes: XAmzTargetGameLiftDescribeFleetAttributesRouter,
  XAmzTargetGameLiftDescribeFleetCapacity: XAmzTargetGameLiftDescribeFleetCapacityRouter,
  XAmzTargetGameLiftDescribeFleetEvents: XAmzTargetGameLiftDescribeFleetEventsRouter,
  XAmzTargetGameLiftDescribeFleetLocationAttributes:
    XAmzTargetGameLiftDescribeFleetLocationAttributesRouter,
  XAmzTargetGameLiftDescribeFleetLocationCapacity:
    XAmzTargetGameLiftDescribeFleetLocationCapacityRouter,
  XAmzTargetGameLiftDescribeFleetLocationUtilization:
    XAmzTargetGameLiftDescribeFleetLocationUtilizationRouter,
  XAmzTargetGameLiftDescribeFleetPortSettings: XAmzTargetGameLiftDescribeFleetPortSettingsRouter,
  XAmzTargetGameLiftDescribeFleetUtilization: XAmzTargetGameLiftDescribeFleetUtilizationRouter,
  XAmzTargetGameLiftDescribeGameServer: XAmzTargetGameLiftDescribeGameServerRouter,
  XAmzTargetGameLiftDescribeGameServerGroup: XAmzTargetGameLiftDescribeGameServerGroupRouter,
  XAmzTargetGameLiftDescribeGameServerInstances:
    XAmzTargetGameLiftDescribeGameServerInstancesRouter,
  XAmzTargetGameLiftDescribeGameSessionDetails: XAmzTargetGameLiftDescribeGameSessionDetailsRouter,
  XAmzTargetGameLiftDescribeGameSessionPlacement:
    XAmzTargetGameLiftDescribeGameSessionPlacementRouter,
  XAmzTargetGameLiftDescribeGameSessionQueues: XAmzTargetGameLiftDescribeGameSessionQueuesRouter,
  XAmzTargetGameLiftDescribeGameSessions: XAmzTargetGameLiftDescribeGameSessionsRouter,
  XAmzTargetGameLiftDescribeInstances: XAmzTargetGameLiftDescribeInstancesRouter,
  XAmzTargetGameLiftDescribeMatchmaking: XAmzTargetGameLiftDescribeMatchmakingRouter,
  XAmzTargetGameLiftDescribeMatchmakingConfigurations:
    XAmzTargetGameLiftDescribeMatchmakingConfigurationsRouter,
  XAmzTargetGameLiftDescribeMatchmakingRuleSets:
    XAmzTargetGameLiftDescribeMatchmakingRuleSetsRouter,
  XAmzTargetGameLiftDescribePlayerSessions: XAmzTargetGameLiftDescribePlayerSessionsRouter,
  XAmzTargetGameLiftDescribeRuntimeConfiguration:
    XAmzTargetGameLiftDescribeRuntimeConfigurationRouter,
  XAmzTargetGameLiftDescribeScalingPolicies: XAmzTargetGameLiftDescribeScalingPoliciesRouter,
  XAmzTargetGameLiftDescribeScript: XAmzTargetGameLiftDescribeScriptRouter,
  XAmzTargetGameLiftDescribeVpcPeeringAuthorizations:
    XAmzTargetGameLiftDescribeVpcPeeringAuthorizationsRouter,
  XAmzTargetGameLiftDescribeVpcPeeringConnections:
    XAmzTargetGameLiftDescribeVpcPeeringConnectionsRouter,
  XAmzTargetGameLiftGetComputeAccess: XAmzTargetGameLiftGetComputeAccessRouter,
  XAmzTargetGameLiftGetComputeAuthToken: XAmzTargetGameLiftGetComputeAuthTokenRouter,
  XAmzTargetGameLiftGetGameSessionLogUrl: XAmzTargetGameLiftGetGameSessionLogUrlRouter,
  XAmzTargetGameLiftGetInstanceAccess: XAmzTargetGameLiftGetInstanceAccessRouter,
  XAmzTargetGameLiftListAliases: XAmzTargetGameLiftListAliasesRouter,
  XAmzTargetGameLiftListBuilds: XAmzTargetGameLiftListBuildsRouter,
  XAmzTargetGameLiftListCompute: XAmzTargetGameLiftListComputeRouter,
  XAmzTargetGameLiftListFleets: XAmzTargetGameLiftListFleetsRouter,
  XAmzTargetGameLiftListGameServerGroups: XAmzTargetGameLiftListGameServerGroupsRouter,
  XAmzTargetGameLiftListGameServers: XAmzTargetGameLiftListGameServersRouter,
  XAmzTargetGameLiftListLocations: XAmzTargetGameLiftListLocationsRouter,
  XAmzTargetGameLiftListScripts: XAmzTargetGameLiftListScriptsRouter,
  XAmzTargetGameLiftListTagsForResource: XAmzTargetGameLiftListTagsForResourceRouter,
  XAmzTargetGameLiftPutScalingPolicy: XAmzTargetGameLiftPutScalingPolicyRouter,
  XAmzTargetGameLiftRegisterCompute: XAmzTargetGameLiftRegisterComputeRouter,
  XAmzTargetGameLiftRegisterGameServer: XAmzTargetGameLiftRegisterGameServerRouter,
  XAmzTargetGameLiftRequestUploadCredentials: XAmzTargetGameLiftRequestUploadCredentialsRouter,
  XAmzTargetGameLiftResolveAlias: XAmzTargetGameLiftResolveAliasRouter,
  XAmzTargetGameLiftResumeGameServerGroup: XAmzTargetGameLiftResumeGameServerGroupRouter,
  XAmzTargetGameLiftSearchGameSessions: XAmzTargetGameLiftSearchGameSessionsRouter,
  XAmzTargetGameLiftStartFleetActions: XAmzTargetGameLiftStartFleetActionsRouter,
  XAmzTargetGameLiftStartGameSessionPlacement: XAmzTargetGameLiftStartGameSessionPlacementRouter,
  XAmzTargetGameLiftStartMatchBackfill: XAmzTargetGameLiftStartMatchBackfillRouter,
  XAmzTargetGameLiftStartMatchmaking: XAmzTargetGameLiftStartMatchmakingRouter,
  XAmzTargetGameLiftStopFleetActions: XAmzTargetGameLiftStopFleetActionsRouter,
  XAmzTargetGameLiftStopGameSessionPlacement: XAmzTargetGameLiftStopGameSessionPlacementRouter,
  XAmzTargetGameLiftStopMatchmaking: XAmzTargetGameLiftStopMatchmakingRouter,
  XAmzTargetGameLiftSuspendGameServerGroup: XAmzTargetGameLiftSuspendGameServerGroupRouter,
  XAmzTargetGameLiftTagResource: XAmzTargetGameLiftTagResourceRouter,
  XAmzTargetGameLiftUntagResource: XAmzTargetGameLiftUntagResourceRouter,
  XAmzTargetGameLiftUpdateAlias: XAmzTargetGameLiftUpdateAliasRouter,
  XAmzTargetGameLiftUpdateBuild: XAmzTargetGameLiftUpdateBuildRouter,
  XAmzTargetGameLiftUpdateFleetAttributes: XAmzTargetGameLiftUpdateFleetAttributesRouter,
  XAmzTargetGameLiftUpdateFleetCapacity: XAmzTargetGameLiftUpdateFleetCapacityRouter,
  XAmzTargetGameLiftUpdateFleetPortSettings: XAmzTargetGameLiftUpdateFleetPortSettingsRouter,
  XAmzTargetGameLiftUpdateGameServer: XAmzTargetGameLiftUpdateGameServerRouter,
  XAmzTargetGameLiftUpdateGameServerGroup: XAmzTargetGameLiftUpdateGameServerGroupRouter,
  XAmzTargetGameLiftUpdateGameSession: XAmzTargetGameLiftUpdateGameSessionRouter,
  XAmzTargetGameLiftUpdateGameSessionQueue: XAmzTargetGameLiftUpdateGameSessionQueueRouter,
  XAmzTargetGameLiftUpdateMatchmakingConfiguration:
    XAmzTargetGameLiftUpdateMatchmakingConfigurationRouter,
  XAmzTargetGameLiftUpdateRuntimeConfiguration: XAmzTargetGameLiftUpdateRuntimeConfigurationRouter,
  XAmzTargetGameLiftUpdateScript: XAmzTargetGameLiftUpdateScriptRouter,
  XAmzTargetGameLiftValidateMatchmakingRuleSet: XAmzTargetGameLiftValidateMatchmakingRuleSetRouter,
})
