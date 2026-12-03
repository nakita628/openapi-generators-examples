import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1ClusterInfo = os.getApiV1ClusterInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Namespaces = os.getApiV1Namespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Namespaces = os.postApiV1Namespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespace = os.getApiV1NamespacesNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1NamespacesNamespaceActivities =
  os.getApiV1NamespacesNamespaceActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesDeprecatedPause =
  os.postApiV1NamespacesNamespaceActivitiesDeprecatedPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesDeprecatedReset =
  os.postApiV1NamespacesNamespaceActivitiesDeprecatedReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesDeprecatedUnpause =
  os.postApiV1NamespacesNamespaceActivitiesDeprecatedUnpause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions =
  os.postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceActivitiesActivityId =
  os.getApiV1NamespacesNamespaceActivitiesActivityId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityId =
  os.postApiV1NamespacesNamespaceActivitiesActivityId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityIdCancel =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityIdComplete =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityIdFail =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdFail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceActivitiesActivityIdOutcome =
  os.getApiV1NamespacesNamespaceActivitiesActivityIdOutcome.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityIdPause =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityIdReset =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceActivitiesActivityIdTerminate =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdTerminate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityIdUnpause =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdUnpause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions =
  os.postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivityComplete =
  os.postApiV1NamespacesNamespaceActivityComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceActivityCount =
  os.getApiV1NamespacesNamespaceActivityCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivityFail =
  os.postApiV1NamespacesNamespaceActivityFail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivityHeartbeat =
  os.postApiV1NamespacesNamespaceActivityHeartbeat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceActivityResolveAsCanceled =
  os.postApiV1NamespacesNamespaceActivityResolveAsCanceled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceArchivedWorkflows =
  os.getApiV1NamespacesNamespaceArchivedWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceBatchOperations =
  os.getApiV1NamespacesNamespaceBatchOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceBatchOperationsJobId =
  os.getApiV1NamespacesNamespaceBatchOperationsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceBatchOperationsJobId =
  os.postApiV1NamespacesNamespaceBatchOperationsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceBatchOperationsJobIdStop =
  os.postApiV1NamespacesNamespaceBatchOperationsJobIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName =
  os.postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NamespacesNamespaceCurrentDeploymentSeriesName =
  os.getApiV1NamespacesNamespaceCurrentDeploymentSeriesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceDeployments =
  os.getApiV1NamespacesNamespaceDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId =
  os.getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability =
  os.getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NamespacesNamespaceNexusOperationCount =
  os.getApiV1NamespacesNamespaceNexusOperationCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceNexusOperations =
  os.getApiV1NamespacesNamespaceNexusOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceNexusOperationsOperationId =
  os.getApiV1NamespacesNamespaceNexusOperationsOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceNexusOperationsOperationId =
  os.postApiV1NamespacesNamespaceNexusOperationsOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceNexusOperationsOperationIdCancel =
  os.postApiV1NamespacesNamespaceNexusOperationsOperationIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceNexusOperationsOperationIdPoll =
  os.getApiV1NamespacesNamespaceNexusOperationsOperationIdPoll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate =
  os.postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NamespacesNamespaceScheduleCount =
  os.getApiV1NamespacesNamespaceScheduleCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceSchedules = os.getApiV1NamespacesNamespaceSchedules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1NamespacesNamespaceSchedulesScheduleId =
  os.getApiV1NamespacesNamespaceSchedulesScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceSchedulesScheduleId =
  os.postApiV1NamespacesNamespaceSchedulesScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceSchedulesScheduleId =
  os.deleteApiV1NamespacesNamespaceSchedulesScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes =
  os.getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceSchedulesScheduleIdPatch =
  os.postApiV1NamespacesNamespaceSchedulesScheduleIdPatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceSchedulesScheduleIdUpdate =
  os.postApiV1NamespacesNamespaceSchedulesScheduleIdUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceSearchAttributes =
  os.getApiV1NamespacesNamespaceSearchAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig =
  os.postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility =
  os.getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules =
  os.getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueName =
  os.getApiV1NamespacesNamespaceTaskQueuesTaskQueueName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceUpdate = os.postApiV1NamespacesNamespaceUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName =
  os.postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId =
  os.getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId =
  os.deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig =
  os.postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata =
  os.postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig =
  os.postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NamespacesNamespaceWorkerDeployments =
  os.getApiV1NamespacesNamespaceWorkerDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName =
  os.getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName =
  os.postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName =
  os.deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion =
  os.postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager =
  os.postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion =
  os.postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NamespacesNamespaceWorkerTaskReachability =
  os.getApiV1NamespacesNamespaceWorkerTaskReachability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceWorkers = os.getApiV1NamespacesNamespaceWorkers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey =
  os.getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceWorkersFetchConfig =
  os.postApiV1NamespacesNamespaceWorkersFetchConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceWorkersHeartbeat =
  os.postApiV1NamespacesNamespaceWorkersHeartbeat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceWorkersUpdateConfig =
  os.postApiV1NamespacesNamespaceWorkersUpdateConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceWorkflowCount =
  os.getApiV1NamespacesNamespaceWorkflowCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceWorkflowRules =
  os.getApiV1NamespacesNamespaceWorkflowRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceWorkflowRules =
  os.postApiV1NamespacesNamespaceWorkflowRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceWorkflowRulesRuleId =
  os.getApiV1NamespacesNamespaceWorkflowRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceWorkflowRulesRuleId =
  os.deleteApiV1NamespacesNamespaceWorkflowRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceWorkflows = os.getApiV1NamespacesNamespaceWorkflows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId =
  os.getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory =
  os.getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse =
  os.getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType =
  os.postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule =
  os.postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowId =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdPause =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName =
  os.postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV1NexusEndpoints = os.getApiV1NexusEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NexusEndpoints = os.postApiV1NexusEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NexusEndpointsId = os.getApiV1NexusEndpointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NexusEndpointsId = os.deleteApiV1NexusEndpointsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1NexusEndpointsIdUpdate = os.postApiV1NexusEndpointsIdUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1SystemInfo = os.getApiV1SystemInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
