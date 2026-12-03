import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonSSMAddTagsToResourceRouter } from './x-amz-target-amazon-ssm-add-tags-to-resource'
import { XAmzTargetAmazonSSMAssociateOpsItemRelatedItemRouter } from './x-amz-target-amazon-ssm-associate-ops-item-related-item'
import { XAmzTargetAmazonSSMCancelCommandRouter } from './x-amz-target-amazon-ssm-cancel-command'
import { XAmzTargetAmazonSSMCancelMaintenanceWindowExecutionRouter } from './x-amz-target-amazon-ssm-cancel-maintenance-window-execution'
import { XAmzTargetAmazonSSMCreateActivationRouter } from './x-amz-target-amazon-ssm-create-activation'
import { XAmzTargetAmazonSSMCreateAssociationRouter } from './x-amz-target-amazon-ssm-create-association'
import { XAmzTargetAmazonSSMCreateAssociationBatchRouter } from './x-amz-target-amazon-ssm-create-association-batch'
import { XAmzTargetAmazonSSMCreateDocumentRouter } from './x-amz-target-amazon-ssm-create-document'
import { XAmzTargetAmazonSSMCreateMaintenanceWindowRouter } from './x-amz-target-amazon-ssm-create-maintenance-window'
import { XAmzTargetAmazonSSMCreateOpsItemRouter } from './x-amz-target-amazon-ssm-create-ops-item'
import { XAmzTargetAmazonSSMCreateOpsMetadataRouter } from './x-amz-target-amazon-ssm-create-ops-metadata'
import { XAmzTargetAmazonSSMCreatePatchBaselineRouter } from './x-amz-target-amazon-ssm-create-patch-baseline'
import { XAmzTargetAmazonSSMCreateResourceDataSyncRouter } from './x-amz-target-amazon-ssm-create-resource-data-sync'
import { XAmzTargetAmazonSSMDeleteActivationRouter } from './x-amz-target-amazon-ssm-delete-activation'
import { XAmzTargetAmazonSSMDeleteAssociationRouter } from './x-amz-target-amazon-ssm-delete-association'
import { XAmzTargetAmazonSSMDeleteDocumentRouter } from './x-amz-target-amazon-ssm-delete-document'
import { XAmzTargetAmazonSSMDeleteInventoryRouter } from './x-amz-target-amazon-ssm-delete-inventory'
import { XAmzTargetAmazonSSMDeleteMaintenanceWindowRouter } from './x-amz-target-amazon-ssm-delete-maintenance-window'
import { XAmzTargetAmazonSSMDeleteOpsMetadataRouter } from './x-amz-target-amazon-ssm-delete-ops-metadata'
import { XAmzTargetAmazonSSMDeleteParameterRouter } from './x-amz-target-amazon-ssm-delete-parameter'
import { XAmzTargetAmazonSSMDeleteParametersRouter } from './x-amz-target-amazon-ssm-delete-parameters'
import { XAmzTargetAmazonSSMDeletePatchBaselineRouter } from './x-amz-target-amazon-ssm-delete-patch-baseline'
import { XAmzTargetAmazonSSMDeleteResourceDataSyncRouter } from './x-amz-target-amazon-ssm-delete-resource-data-sync'
import { XAmzTargetAmazonSSMDeleteResourcePolicyRouter } from './x-amz-target-amazon-ssm-delete-resource-policy'
import { XAmzTargetAmazonSSMDeregisterManagedInstanceRouter } from './x-amz-target-amazon-ssm-deregister-managed-instance'
import { XAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupRouter } from './x-amz-target-amazon-ssm-deregister-patch-baseline-for-patch-group'
import { XAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowRouter } from './x-amz-target-amazon-ssm-deregister-target-from-maintenance-window'
import { XAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowRouter } from './x-amz-target-amazon-ssm-deregister-task-from-maintenance-window'
import { XAmzTargetAmazonSSMDescribeActivationsRouter } from './x-amz-target-amazon-ssm-describe-activations'
import { XAmzTargetAmazonSSMDescribeAssociationRouter } from './x-amz-target-amazon-ssm-describe-association'
import { XAmzTargetAmazonSSMDescribeAssociationExecutionTargetsRouter } from './x-amz-target-amazon-ssm-describe-association-execution-targets'
import { XAmzTargetAmazonSSMDescribeAssociationExecutionsRouter } from './x-amz-target-amazon-ssm-describe-association-executions'
import { XAmzTargetAmazonSSMDescribeAutomationExecutionsRouter } from './x-amz-target-amazon-ssm-describe-automation-executions'
import { XAmzTargetAmazonSSMDescribeAutomationStepExecutionsRouter } from './x-amz-target-amazon-ssm-describe-automation-step-executions'
import { XAmzTargetAmazonSSMDescribeAvailablePatchesRouter } from './x-amz-target-amazon-ssm-describe-available-patches'
import { XAmzTargetAmazonSSMDescribeDocumentRouter } from './x-amz-target-amazon-ssm-describe-document'
import { XAmzTargetAmazonSSMDescribeDocumentPermissionRouter } from './x-amz-target-amazon-ssm-describe-document-permission'
import { XAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsRouter } from './x-amz-target-amazon-ssm-describe-effective-instance-associations'
import { XAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineRouter } from './x-amz-target-amazon-ssm-describe-effective-patches-for-patch-baseline'
import { XAmzTargetAmazonSSMDescribeInstanceAssociationsStatusRouter } from './x-amz-target-amazon-ssm-describe-instance-associations-status'
import { XAmzTargetAmazonSSMDescribeInstanceInformationRouter } from './x-amz-target-amazon-ssm-describe-instance-information'
import { XAmzTargetAmazonSSMDescribeInstancePatchStatesRouter } from './x-amz-target-amazon-ssm-describe-instance-patch-states'
import { XAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupRouter } from './x-amz-target-amazon-ssm-describe-instance-patch-states-for-patch-group'
import { XAmzTargetAmazonSSMDescribeInstancePatchesRouter } from './x-amz-target-amazon-ssm-describe-instance-patches'
import { XAmzTargetAmazonSSMDescribeInventoryDeletionsRouter } from './x-amz-target-amazon-ssm-describe-inventory-deletions'
import { XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsRouter } from './x-amz-target-amazon-ssm-describe-maintenance-window-execution-task-invocations'
import { XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksRouter } from './x-amz-target-amazon-ssm-describe-maintenance-window-execution-tasks'
import { XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsRouter } from './x-amz-target-amazon-ssm-describe-maintenance-window-executions'
import { XAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleRouter } from './x-amz-target-amazon-ssm-describe-maintenance-window-schedule'
import { XAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsRouter } from './x-amz-target-amazon-ssm-describe-maintenance-window-targets'
import { XAmzTargetAmazonSSMDescribeMaintenanceWindowTasksRouter } from './x-amz-target-amazon-ssm-describe-maintenance-window-tasks'
import { XAmzTargetAmazonSSMDescribeMaintenanceWindowsRouter } from './x-amz-target-amazon-ssm-describe-maintenance-windows'
import { XAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetRouter } from './x-amz-target-amazon-ssm-describe-maintenance-windows-for-target'
import { XAmzTargetAmazonSSMDescribeOpsItemsRouter } from './x-amz-target-amazon-ssm-describe-ops-items'
import { XAmzTargetAmazonSSMDescribeParametersRouter } from './x-amz-target-amazon-ssm-describe-parameters'
import { XAmzTargetAmazonSSMDescribePatchBaselinesRouter } from './x-amz-target-amazon-ssm-describe-patch-baselines'
import { XAmzTargetAmazonSSMDescribePatchGroupStateRouter } from './x-amz-target-amazon-ssm-describe-patch-group-state'
import { XAmzTargetAmazonSSMDescribePatchGroupsRouter } from './x-amz-target-amazon-ssm-describe-patch-groups'
import { XAmzTargetAmazonSSMDescribePatchPropertiesRouter } from './x-amz-target-amazon-ssm-describe-patch-properties'
import { XAmzTargetAmazonSSMDescribeSessionsRouter } from './x-amz-target-amazon-ssm-describe-sessions'
import { XAmzTargetAmazonSSMDisassociateOpsItemRelatedItemRouter } from './x-amz-target-amazon-ssm-disassociate-ops-item-related-item'
import { XAmzTargetAmazonSSMGetAutomationExecutionRouter } from './x-amz-target-amazon-ssm-get-automation-execution'
import { XAmzTargetAmazonSSMGetCalendarStateRouter } from './x-amz-target-amazon-ssm-get-calendar-state'
import { XAmzTargetAmazonSSMGetCommandInvocationRouter } from './x-amz-target-amazon-ssm-get-command-invocation'
import { XAmzTargetAmazonSSMGetConnectionStatusRouter } from './x-amz-target-amazon-ssm-get-connection-status'
import { XAmzTargetAmazonSSMGetDefaultPatchBaselineRouter } from './x-amz-target-amazon-ssm-get-default-patch-baseline'
import { XAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceRouter } from './x-amz-target-amazon-ssm-get-deployable-patch-snapshot-for-instance'
import { XAmzTargetAmazonSSMGetDocumentRouter } from './x-amz-target-amazon-ssm-get-document'
import { XAmzTargetAmazonSSMGetInventoryRouter } from './x-amz-target-amazon-ssm-get-inventory'
import { XAmzTargetAmazonSSMGetInventorySchemaRouter } from './x-amz-target-amazon-ssm-get-inventory-schema'
import { XAmzTargetAmazonSSMGetMaintenanceWindowRouter } from './x-amz-target-amazon-ssm-get-maintenance-window'
import { XAmzTargetAmazonSSMGetMaintenanceWindowExecutionRouter } from './x-amz-target-amazon-ssm-get-maintenance-window-execution'
import { XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskRouter } from './x-amz-target-amazon-ssm-get-maintenance-window-execution-task'
import { XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationRouter } from './x-amz-target-amazon-ssm-get-maintenance-window-execution-task-invocation'
import { XAmzTargetAmazonSSMGetMaintenanceWindowTaskRouter } from './x-amz-target-amazon-ssm-get-maintenance-window-task'
import { XAmzTargetAmazonSSMGetOpsItemRouter } from './x-amz-target-amazon-ssm-get-ops-item'
import { XAmzTargetAmazonSSMGetOpsMetadataRouter } from './x-amz-target-amazon-ssm-get-ops-metadata'
import { XAmzTargetAmazonSSMGetOpsSummaryRouter } from './x-amz-target-amazon-ssm-get-ops-summary'
import { XAmzTargetAmazonSSMGetParameterRouter } from './x-amz-target-amazon-ssm-get-parameter'
import { XAmzTargetAmazonSSMGetParameterHistoryRouter } from './x-amz-target-amazon-ssm-get-parameter-history'
import { XAmzTargetAmazonSSMGetParametersRouter } from './x-amz-target-amazon-ssm-get-parameters'
import { XAmzTargetAmazonSSMGetParametersByPathRouter } from './x-amz-target-amazon-ssm-get-parameters-by-path'
import { XAmzTargetAmazonSSMGetPatchBaselineRouter } from './x-amz-target-amazon-ssm-get-patch-baseline'
import { XAmzTargetAmazonSSMGetPatchBaselineForPatchGroupRouter } from './x-amz-target-amazon-ssm-get-patch-baseline-for-patch-group'
import { XAmzTargetAmazonSSMGetResourcePoliciesRouter } from './x-amz-target-amazon-ssm-get-resource-policies'
import { XAmzTargetAmazonSSMGetServiceSettingRouter } from './x-amz-target-amazon-ssm-get-service-setting'
import { XAmzTargetAmazonSSMLabelParameterVersionRouter } from './x-amz-target-amazon-ssm-label-parameter-version'
import { XAmzTargetAmazonSSMListAssociationVersionsRouter } from './x-amz-target-amazon-ssm-list-association-versions'
import { XAmzTargetAmazonSSMListAssociationsRouter } from './x-amz-target-amazon-ssm-list-associations'
import { XAmzTargetAmazonSSMListCommandInvocationsRouter } from './x-amz-target-amazon-ssm-list-command-invocations'
import { XAmzTargetAmazonSSMListCommandsRouter } from './x-amz-target-amazon-ssm-list-commands'
import { XAmzTargetAmazonSSMListComplianceItemsRouter } from './x-amz-target-amazon-ssm-list-compliance-items'
import { XAmzTargetAmazonSSMListComplianceSummariesRouter } from './x-amz-target-amazon-ssm-list-compliance-summaries'
import { XAmzTargetAmazonSSMListDocumentMetadataHistoryRouter } from './x-amz-target-amazon-ssm-list-document-metadata-history'
import { XAmzTargetAmazonSSMListDocumentVersionsRouter } from './x-amz-target-amazon-ssm-list-document-versions'
import { XAmzTargetAmazonSSMListDocumentsRouter } from './x-amz-target-amazon-ssm-list-documents'
import { XAmzTargetAmazonSSMListInventoryEntriesRouter } from './x-amz-target-amazon-ssm-list-inventory-entries'
import { XAmzTargetAmazonSSMListOpsItemEventsRouter } from './x-amz-target-amazon-ssm-list-ops-item-events'
import { XAmzTargetAmazonSSMListOpsItemRelatedItemsRouter } from './x-amz-target-amazon-ssm-list-ops-item-related-items'
import { XAmzTargetAmazonSSMListOpsMetadataRouter } from './x-amz-target-amazon-ssm-list-ops-metadata'
import { XAmzTargetAmazonSSMListResourceComplianceSummariesRouter } from './x-amz-target-amazon-ssm-list-resource-compliance-summaries'
import { XAmzTargetAmazonSSMListResourceDataSyncRouter } from './x-amz-target-amazon-ssm-list-resource-data-sync'
import { XAmzTargetAmazonSSMListTagsForResourceRouter } from './x-amz-target-amazon-ssm-list-tags-for-resource'
import { XAmzTargetAmazonSSMModifyDocumentPermissionRouter } from './x-amz-target-amazon-ssm-modify-document-permission'
import { XAmzTargetAmazonSSMPutComplianceItemsRouter } from './x-amz-target-amazon-ssm-put-compliance-items'
import { XAmzTargetAmazonSSMPutInventoryRouter } from './x-amz-target-amazon-ssm-put-inventory'
import { XAmzTargetAmazonSSMPutParameterRouter } from './x-amz-target-amazon-ssm-put-parameter'
import { XAmzTargetAmazonSSMPutResourcePolicyRouter } from './x-amz-target-amazon-ssm-put-resource-policy'
import { XAmzTargetAmazonSSMRegisterDefaultPatchBaselineRouter } from './x-amz-target-amazon-ssm-register-default-patch-baseline'
import { XAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupRouter } from './x-amz-target-amazon-ssm-register-patch-baseline-for-patch-group'
import { XAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowRouter } from './x-amz-target-amazon-ssm-register-target-with-maintenance-window'
import { XAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowRouter } from './x-amz-target-amazon-ssm-register-task-with-maintenance-window'
import { XAmzTargetAmazonSSMRemoveTagsFromResourceRouter } from './x-amz-target-amazon-ssm-remove-tags-from-resource'
import { XAmzTargetAmazonSSMResetServiceSettingRouter } from './x-amz-target-amazon-ssm-reset-service-setting'
import { XAmzTargetAmazonSSMResumeSessionRouter } from './x-amz-target-amazon-ssm-resume-session'
import { XAmzTargetAmazonSSMSendAutomationSignalRouter } from './x-amz-target-amazon-ssm-send-automation-signal'
import { XAmzTargetAmazonSSMSendCommandRouter } from './x-amz-target-amazon-ssm-send-command'
import { XAmzTargetAmazonSSMStartAssociationsOnceRouter } from './x-amz-target-amazon-ssm-start-associations-once'
import { XAmzTargetAmazonSSMStartAutomationExecutionRouter } from './x-amz-target-amazon-ssm-start-automation-execution'
import { XAmzTargetAmazonSSMStartChangeRequestExecutionRouter } from './x-amz-target-amazon-ssm-start-change-request-execution'
import { XAmzTargetAmazonSSMStartSessionRouter } from './x-amz-target-amazon-ssm-start-session'
import { XAmzTargetAmazonSSMStopAutomationExecutionRouter } from './x-amz-target-amazon-ssm-stop-automation-execution'
import { XAmzTargetAmazonSSMTerminateSessionRouter } from './x-amz-target-amazon-ssm-terminate-session'
import { XAmzTargetAmazonSSMUnlabelParameterVersionRouter } from './x-amz-target-amazon-ssm-unlabel-parameter-version'
import { XAmzTargetAmazonSSMUpdateAssociationRouter } from './x-amz-target-amazon-ssm-update-association'
import { XAmzTargetAmazonSSMUpdateAssociationStatusRouter } from './x-amz-target-amazon-ssm-update-association-status'
import { XAmzTargetAmazonSSMUpdateDocumentRouter } from './x-amz-target-amazon-ssm-update-document'
import { XAmzTargetAmazonSSMUpdateDocumentDefaultVersionRouter } from './x-amz-target-amazon-ssm-update-document-default-version'
import { XAmzTargetAmazonSSMUpdateDocumentMetadataRouter } from './x-amz-target-amazon-ssm-update-document-metadata'
import { XAmzTargetAmazonSSMUpdateMaintenanceWindowRouter } from './x-amz-target-amazon-ssm-update-maintenance-window'
import { XAmzTargetAmazonSSMUpdateMaintenanceWindowTargetRouter } from './x-amz-target-amazon-ssm-update-maintenance-window-target'
import { XAmzTargetAmazonSSMUpdateMaintenanceWindowTaskRouter } from './x-amz-target-amazon-ssm-update-maintenance-window-task'
import { XAmzTargetAmazonSSMUpdateManagedInstanceRoleRouter } from './x-amz-target-amazon-ssm-update-managed-instance-role'
import { XAmzTargetAmazonSSMUpdateOpsItemRouter } from './x-amz-target-amazon-ssm-update-ops-item'
import { XAmzTargetAmazonSSMUpdateOpsMetadataRouter } from './x-amz-target-amazon-ssm-update-ops-metadata'
import { XAmzTargetAmazonSSMUpdatePatchBaselineRouter } from './x-amz-target-amazon-ssm-update-patch-baseline'
import { XAmzTargetAmazonSSMUpdateResourceDataSyncRouter } from './x-amz-target-amazon-ssm-update-resource-data-sync'
import { XAmzTargetAmazonSSMUpdateServiceSettingRouter } from './x-amz-target-amazon-ssm-update-service-setting'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonSSMAddTagsToResource: XAmzTargetAmazonSSMAddTagsToResourceRouter,
  XAmzTargetAmazonSSMAssociateOpsItemRelatedItem:
    XAmzTargetAmazonSSMAssociateOpsItemRelatedItemRouter,
  XAmzTargetAmazonSSMCancelCommand: XAmzTargetAmazonSSMCancelCommandRouter,
  XAmzTargetAmazonSSMCancelMaintenanceWindowExecution:
    XAmzTargetAmazonSSMCancelMaintenanceWindowExecutionRouter,
  XAmzTargetAmazonSSMCreateActivation: XAmzTargetAmazonSSMCreateActivationRouter,
  XAmzTargetAmazonSSMCreateAssociation: XAmzTargetAmazonSSMCreateAssociationRouter,
  XAmzTargetAmazonSSMCreateAssociationBatch: XAmzTargetAmazonSSMCreateAssociationBatchRouter,
  XAmzTargetAmazonSSMCreateDocument: XAmzTargetAmazonSSMCreateDocumentRouter,
  XAmzTargetAmazonSSMCreateMaintenanceWindow: XAmzTargetAmazonSSMCreateMaintenanceWindowRouter,
  XAmzTargetAmazonSSMCreateOpsItem: XAmzTargetAmazonSSMCreateOpsItemRouter,
  XAmzTargetAmazonSSMCreateOpsMetadata: XAmzTargetAmazonSSMCreateOpsMetadataRouter,
  XAmzTargetAmazonSSMCreatePatchBaseline: XAmzTargetAmazonSSMCreatePatchBaselineRouter,
  XAmzTargetAmazonSSMCreateResourceDataSync: XAmzTargetAmazonSSMCreateResourceDataSyncRouter,
  XAmzTargetAmazonSSMDeleteActivation: XAmzTargetAmazonSSMDeleteActivationRouter,
  XAmzTargetAmazonSSMDeleteAssociation: XAmzTargetAmazonSSMDeleteAssociationRouter,
  XAmzTargetAmazonSSMDeleteDocument: XAmzTargetAmazonSSMDeleteDocumentRouter,
  XAmzTargetAmazonSSMDeleteInventory: XAmzTargetAmazonSSMDeleteInventoryRouter,
  XAmzTargetAmazonSSMDeleteMaintenanceWindow: XAmzTargetAmazonSSMDeleteMaintenanceWindowRouter,
  XAmzTargetAmazonSSMDeleteOpsMetadata: XAmzTargetAmazonSSMDeleteOpsMetadataRouter,
  XAmzTargetAmazonSSMDeleteParameter: XAmzTargetAmazonSSMDeleteParameterRouter,
  XAmzTargetAmazonSSMDeleteParameters: XAmzTargetAmazonSSMDeleteParametersRouter,
  XAmzTargetAmazonSSMDeletePatchBaseline: XAmzTargetAmazonSSMDeletePatchBaselineRouter,
  XAmzTargetAmazonSSMDeleteResourceDataSync: XAmzTargetAmazonSSMDeleteResourceDataSyncRouter,
  XAmzTargetAmazonSSMDeleteResourcePolicy: XAmzTargetAmazonSSMDeleteResourcePolicyRouter,
  XAmzTargetAmazonSSMDeregisterManagedInstance: XAmzTargetAmazonSSMDeregisterManagedInstanceRouter,
  XAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroup:
    XAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupRouter,
  XAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindow:
    XAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowRouter,
  XAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindow:
    XAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowRouter,
  XAmzTargetAmazonSSMDescribeActivations: XAmzTargetAmazonSSMDescribeActivationsRouter,
  XAmzTargetAmazonSSMDescribeAssociation: XAmzTargetAmazonSSMDescribeAssociationRouter,
  XAmzTargetAmazonSSMDescribeAssociationExecutionTargets:
    XAmzTargetAmazonSSMDescribeAssociationExecutionTargetsRouter,
  XAmzTargetAmazonSSMDescribeAssociationExecutions:
    XAmzTargetAmazonSSMDescribeAssociationExecutionsRouter,
  XAmzTargetAmazonSSMDescribeAutomationExecutions:
    XAmzTargetAmazonSSMDescribeAutomationExecutionsRouter,
  XAmzTargetAmazonSSMDescribeAutomationStepExecutions:
    XAmzTargetAmazonSSMDescribeAutomationStepExecutionsRouter,
  XAmzTargetAmazonSSMDescribeAvailablePatches: XAmzTargetAmazonSSMDescribeAvailablePatchesRouter,
  XAmzTargetAmazonSSMDescribeDocument: XAmzTargetAmazonSSMDescribeDocumentRouter,
  XAmzTargetAmazonSSMDescribeDocumentPermission:
    XAmzTargetAmazonSSMDescribeDocumentPermissionRouter,
  XAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations:
    XAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsRouter,
  XAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaseline:
    XAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineRouter,
  XAmzTargetAmazonSSMDescribeInstanceAssociationsStatus:
    XAmzTargetAmazonSSMDescribeInstanceAssociationsStatusRouter,
  XAmzTargetAmazonSSMDescribeInstanceInformation:
    XAmzTargetAmazonSSMDescribeInstanceInformationRouter,
  XAmzTargetAmazonSSMDescribeInstancePatchStates:
    XAmzTargetAmazonSSMDescribeInstancePatchStatesRouter,
  XAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroup:
    XAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupRouter,
  XAmzTargetAmazonSSMDescribeInstancePatches: XAmzTargetAmazonSSMDescribeInstancePatchesRouter,
  XAmzTargetAmazonSSMDescribeInventoryDeletions:
    XAmzTargetAmazonSSMDescribeInventoryDeletionsRouter,
  XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocations:
    XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsRouter,
  XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasks:
    XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksRouter,
  XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutions:
    XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsRouter,
  XAmzTargetAmazonSSMDescribeMaintenanceWindowSchedule:
    XAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleRouter,
  XAmzTargetAmazonSSMDescribeMaintenanceWindowTargets:
    XAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsRouter,
  XAmzTargetAmazonSSMDescribeMaintenanceWindowTasks:
    XAmzTargetAmazonSSMDescribeMaintenanceWindowTasksRouter,
  XAmzTargetAmazonSSMDescribeMaintenanceWindows:
    XAmzTargetAmazonSSMDescribeMaintenanceWindowsRouter,
  XAmzTargetAmazonSSMDescribeMaintenanceWindowsForTarget:
    XAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetRouter,
  XAmzTargetAmazonSSMDescribeOpsItems: XAmzTargetAmazonSSMDescribeOpsItemsRouter,
  XAmzTargetAmazonSSMDescribeParameters: XAmzTargetAmazonSSMDescribeParametersRouter,
  XAmzTargetAmazonSSMDescribePatchBaselines: XAmzTargetAmazonSSMDescribePatchBaselinesRouter,
  XAmzTargetAmazonSSMDescribePatchGroupState: XAmzTargetAmazonSSMDescribePatchGroupStateRouter,
  XAmzTargetAmazonSSMDescribePatchGroups: XAmzTargetAmazonSSMDescribePatchGroupsRouter,
  XAmzTargetAmazonSSMDescribePatchProperties: XAmzTargetAmazonSSMDescribePatchPropertiesRouter,
  XAmzTargetAmazonSSMDescribeSessions: XAmzTargetAmazonSSMDescribeSessionsRouter,
  XAmzTargetAmazonSSMDisassociateOpsItemRelatedItem:
    XAmzTargetAmazonSSMDisassociateOpsItemRelatedItemRouter,
  XAmzTargetAmazonSSMGetAutomationExecution: XAmzTargetAmazonSSMGetAutomationExecutionRouter,
  XAmzTargetAmazonSSMGetCalendarState: XAmzTargetAmazonSSMGetCalendarStateRouter,
  XAmzTargetAmazonSSMGetCommandInvocation: XAmzTargetAmazonSSMGetCommandInvocationRouter,
  XAmzTargetAmazonSSMGetConnectionStatus: XAmzTargetAmazonSSMGetConnectionStatusRouter,
  XAmzTargetAmazonSSMGetDefaultPatchBaseline: XAmzTargetAmazonSSMGetDefaultPatchBaselineRouter,
  XAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstance:
    XAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceRouter,
  XAmzTargetAmazonSSMGetDocument: XAmzTargetAmazonSSMGetDocumentRouter,
  XAmzTargetAmazonSSMGetInventory: XAmzTargetAmazonSSMGetInventoryRouter,
  XAmzTargetAmazonSSMGetInventorySchema: XAmzTargetAmazonSSMGetInventorySchemaRouter,
  XAmzTargetAmazonSSMGetMaintenanceWindow: XAmzTargetAmazonSSMGetMaintenanceWindowRouter,
  XAmzTargetAmazonSSMGetMaintenanceWindowExecution:
    XAmzTargetAmazonSSMGetMaintenanceWindowExecutionRouter,
  XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTask:
    XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskRouter,
  XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocation:
    XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationRouter,
  XAmzTargetAmazonSSMGetMaintenanceWindowTask: XAmzTargetAmazonSSMGetMaintenanceWindowTaskRouter,
  XAmzTargetAmazonSSMGetOpsItem: XAmzTargetAmazonSSMGetOpsItemRouter,
  XAmzTargetAmazonSSMGetOpsMetadata: XAmzTargetAmazonSSMGetOpsMetadataRouter,
  XAmzTargetAmazonSSMGetOpsSummary: XAmzTargetAmazonSSMGetOpsSummaryRouter,
  XAmzTargetAmazonSSMGetParameter: XAmzTargetAmazonSSMGetParameterRouter,
  XAmzTargetAmazonSSMGetParameterHistory: XAmzTargetAmazonSSMGetParameterHistoryRouter,
  XAmzTargetAmazonSSMGetParameters: XAmzTargetAmazonSSMGetParametersRouter,
  XAmzTargetAmazonSSMGetParametersByPath: XAmzTargetAmazonSSMGetParametersByPathRouter,
  XAmzTargetAmazonSSMGetPatchBaseline: XAmzTargetAmazonSSMGetPatchBaselineRouter,
  XAmzTargetAmazonSSMGetPatchBaselineForPatchGroup:
    XAmzTargetAmazonSSMGetPatchBaselineForPatchGroupRouter,
  XAmzTargetAmazonSSMGetResourcePolicies: XAmzTargetAmazonSSMGetResourcePoliciesRouter,
  XAmzTargetAmazonSSMGetServiceSetting: XAmzTargetAmazonSSMGetServiceSettingRouter,
  XAmzTargetAmazonSSMLabelParameterVersion: XAmzTargetAmazonSSMLabelParameterVersionRouter,
  XAmzTargetAmazonSSMListAssociationVersions: XAmzTargetAmazonSSMListAssociationVersionsRouter,
  XAmzTargetAmazonSSMListAssociations: XAmzTargetAmazonSSMListAssociationsRouter,
  XAmzTargetAmazonSSMListCommandInvocations: XAmzTargetAmazonSSMListCommandInvocationsRouter,
  XAmzTargetAmazonSSMListCommands: XAmzTargetAmazonSSMListCommandsRouter,
  XAmzTargetAmazonSSMListComplianceItems: XAmzTargetAmazonSSMListComplianceItemsRouter,
  XAmzTargetAmazonSSMListComplianceSummaries: XAmzTargetAmazonSSMListComplianceSummariesRouter,
  XAmzTargetAmazonSSMListDocumentMetadataHistory:
    XAmzTargetAmazonSSMListDocumentMetadataHistoryRouter,
  XAmzTargetAmazonSSMListDocumentVersions: XAmzTargetAmazonSSMListDocumentVersionsRouter,
  XAmzTargetAmazonSSMListDocuments: XAmzTargetAmazonSSMListDocumentsRouter,
  XAmzTargetAmazonSSMListInventoryEntries: XAmzTargetAmazonSSMListInventoryEntriesRouter,
  XAmzTargetAmazonSSMListOpsItemEvents: XAmzTargetAmazonSSMListOpsItemEventsRouter,
  XAmzTargetAmazonSSMListOpsItemRelatedItems: XAmzTargetAmazonSSMListOpsItemRelatedItemsRouter,
  XAmzTargetAmazonSSMListOpsMetadata: XAmzTargetAmazonSSMListOpsMetadataRouter,
  XAmzTargetAmazonSSMListResourceComplianceSummaries:
    XAmzTargetAmazonSSMListResourceComplianceSummariesRouter,
  XAmzTargetAmazonSSMListResourceDataSync: XAmzTargetAmazonSSMListResourceDataSyncRouter,
  XAmzTargetAmazonSSMListTagsForResource: XAmzTargetAmazonSSMListTagsForResourceRouter,
  XAmzTargetAmazonSSMModifyDocumentPermission: XAmzTargetAmazonSSMModifyDocumentPermissionRouter,
  XAmzTargetAmazonSSMPutComplianceItems: XAmzTargetAmazonSSMPutComplianceItemsRouter,
  XAmzTargetAmazonSSMPutInventory: XAmzTargetAmazonSSMPutInventoryRouter,
  XAmzTargetAmazonSSMPutParameter: XAmzTargetAmazonSSMPutParameterRouter,
  XAmzTargetAmazonSSMPutResourcePolicy: XAmzTargetAmazonSSMPutResourcePolicyRouter,
  XAmzTargetAmazonSSMRegisterDefaultPatchBaseline:
    XAmzTargetAmazonSSMRegisterDefaultPatchBaselineRouter,
  XAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroup:
    XAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupRouter,
  XAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindow:
    XAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowRouter,
  XAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindow:
    XAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowRouter,
  XAmzTargetAmazonSSMRemoveTagsFromResource: XAmzTargetAmazonSSMRemoveTagsFromResourceRouter,
  XAmzTargetAmazonSSMResetServiceSetting: XAmzTargetAmazonSSMResetServiceSettingRouter,
  XAmzTargetAmazonSSMResumeSession: XAmzTargetAmazonSSMResumeSessionRouter,
  XAmzTargetAmazonSSMSendAutomationSignal: XAmzTargetAmazonSSMSendAutomationSignalRouter,
  XAmzTargetAmazonSSMSendCommand: XAmzTargetAmazonSSMSendCommandRouter,
  XAmzTargetAmazonSSMStartAssociationsOnce: XAmzTargetAmazonSSMStartAssociationsOnceRouter,
  XAmzTargetAmazonSSMStartAutomationExecution: XAmzTargetAmazonSSMStartAutomationExecutionRouter,
  XAmzTargetAmazonSSMStartChangeRequestExecution:
    XAmzTargetAmazonSSMStartChangeRequestExecutionRouter,
  XAmzTargetAmazonSSMStartSession: XAmzTargetAmazonSSMStartSessionRouter,
  XAmzTargetAmazonSSMStopAutomationExecution: XAmzTargetAmazonSSMStopAutomationExecutionRouter,
  XAmzTargetAmazonSSMTerminateSession: XAmzTargetAmazonSSMTerminateSessionRouter,
  XAmzTargetAmazonSSMUnlabelParameterVersion: XAmzTargetAmazonSSMUnlabelParameterVersionRouter,
  XAmzTargetAmazonSSMUpdateAssociation: XAmzTargetAmazonSSMUpdateAssociationRouter,
  XAmzTargetAmazonSSMUpdateAssociationStatus: XAmzTargetAmazonSSMUpdateAssociationStatusRouter,
  XAmzTargetAmazonSSMUpdateDocument: XAmzTargetAmazonSSMUpdateDocumentRouter,
  XAmzTargetAmazonSSMUpdateDocumentDefaultVersion:
    XAmzTargetAmazonSSMUpdateDocumentDefaultVersionRouter,
  XAmzTargetAmazonSSMUpdateDocumentMetadata: XAmzTargetAmazonSSMUpdateDocumentMetadataRouter,
  XAmzTargetAmazonSSMUpdateMaintenanceWindow: XAmzTargetAmazonSSMUpdateMaintenanceWindowRouter,
  XAmzTargetAmazonSSMUpdateMaintenanceWindowTarget:
    XAmzTargetAmazonSSMUpdateMaintenanceWindowTargetRouter,
  XAmzTargetAmazonSSMUpdateMaintenanceWindowTask:
    XAmzTargetAmazonSSMUpdateMaintenanceWindowTaskRouter,
  XAmzTargetAmazonSSMUpdateManagedInstanceRole: XAmzTargetAmazonSSMUpdateManagedInstanceRoleRouter,
  XAmzTargetAmazonSSMUpdateOpsItem: XAmzTargetAmazonSSMUpdateOpsItemRouter,
  XAmzTargetAmazonSSMUpdateOpsMetadata: XAmzTargetAmazonSSMUpdateOpsMetadataRouter,
  XAmzTargetAmazonSSMUpdatePatchBaseline: XAmzTargetAmazonSSMUpdatePatchBaselineRouter,
  XAmzTargetAmazonSSMUpdateResourceDataSync: XAmzTargetAmazonSSMUpdateResourceDataSyncRouter,
  XAmzTargetAmazonSSMUpdateServiceSetting: XAmzTargetAmazonSSMUpdateServiceSettingRouter,
})
