import { initTRPC } from '@trpc/server'
import { ActionActivateOrganizationsAccessRouter } from './action-activate-organizations-access'
import { ActionActivateTypeRouter } from './action-activate-type'
import { ActionBatchDescribeTypeConfigurationsRouter } from './action-batch-describe-type-configurations'
import { ActionCancelUpdateStackRouter } from './action-cancel-update-stack'
import { ActionContinueUpdateRollbackRouter } from './action-continue-update-rollback'
import { ActionCreateChangeSetRouter } from './action-create-change-set'
import { ActionCreateStackRouter } from './action-create-stack'
import { ActionCreateStackInstancesRouter } from './action-create-stack-instances'
import { ActionCreateStackSetRouter } from './action-create-stack-set'
import { ActionDeactivateOrganizationsAccessRouter } from './action-deactivate-organizations-access'
import { ActionDeactivateTypeRouter } from './action-deactivate-type'
import { ActionDeleteChangeSetRouter } from './action-delete-change-set'
import { ActionDeleteStackRouter } from './action-delete-stack'
import { ActionDeleteStackInstancesRouter } from './action-delete-stack-instances'
import { ActionDeleteStackSetRouter } from './action-delete-stack-set'
import { ActionDeregisterTypeRouter } from './action-deregister-type'
import { ActionDescribeAccountLimitsRouter } from './action-describe-account-limits'
import { ActionDescribeChangeSetRouter } from './action-describe-change-set'
import { ActionDescribeChangeSetHooksRouter } from './action-describe-change-set-hooks'
import { ActionDescribeOrganizationsAccessRouter } from './action-describe-organizations-access'
import { ActionDescribePublisherRouter } from './action-describe-publisher'
import { ActionDescribeStackDriftDetectionStatusRouter } from './action-describe-stack-drift-detection-status'
import { ActionDescribeStackEventsRouter } from './action-describe-stack-events'
import { ActionDescribeStackInstanceRouter } from './action-describe-stack-instance'
import { ActionDescribeStackResourceRouter } from './action-describe-stack-resource'
import { ActionDescribeStackResourceDriftsRouter } from './action-describe-stack-resource-drifts'
import { ActionDescribeStackResourcesRouter } from './action-describe-stack-resources'
import { ActionDescribeStackSetRouter } from './action-describe-stack-set'
import { ActionDescribeStackSetOperationRouter } from './action-describe-stack-set-operation'
import { ActionDescribeStacksRouter } from './action-describe-stacks'
import { ActionDescribeTypeRouter } from './action-describe-type'
import { ActionDescribeTypeRegistrationRouter } from './action-describe-type-registration'
import { ActionDetectStackDriftRouter } from './action-detect-stack-drift'
import { ActionDetectStackResourceDriftRouter } from './action-detect-stack-resource-drift'
import { ActionDetectStackSetDriftRouter } from './action-detect-stack-set-drift'
import { ActionEstimateTemplateCostRouter } from './action-estimate-template-cost'
import { ActionExecuteChangeSetRouter } from './action-execute-change-set'
import { ActionGetStackPolicyRouter } from './action-get-stack-policy'
import { ActionGetTemplateRouter } from './action-get-template'
import { ActionGetTemplateSummaryRouter } from './action-get-template-summary'
import { ActionImportStacksToStackSetRouter } from './action-import-stacks-to-stack-set'
import { ActionListChangeSetsRouter } from './action-list-change-sets'
import { ActionListExportsRouter } from './action-list-exports'
import { ActionListImportsRouter } from './action-list-imports'
import { ActionListStackInstanceResourceDriftsRouter } from './action-list-stack-instance-resource-drifts'
import { ActionListStackInstancesRouter } from './action-list-stack-instances'
import { ActionListStackResourcesRouter } from './action-list-stack-resources'
import { ActionListStackSetOperationResultsRouter } from './action-list-stack-set-operation-results'
import { ActionListStackSetOperationsRouter } from './action-list-stack-set-operations'
import { ActionListStackSetsRouter } from './action-list-stack-sets'
import { ActionListStacksRouter } from './action-list-stacks'
import { ActionListTypeRegistrationsRouter } from './action-list-type-registrations'
import { ActionListTypeVersionsRouter } from './action-list-type-versions'
import { ActionListTypesRouter } from './action-list-types'
import { ActionPublishTypeRouter } from './action-publish-type'
import { ActionRecordHandlerProgressRouter } from './action-record-handler-progress'
import { ActionRegisterPublisherRouter } from './action-register-publisher'
import { ActionRegisterTypeRouter } from './action-register-type'
import { ActionRollbackStackRouter } from './action-rollback-stack'
import { ActionSetStackPolicyRouter } from './action-set-stack-policy'
import { ActionSetTypeConfigurationRouter } from './action-set-type-configuration'
import { ActionSetTypeDefaultVersionRouter } from './action-set-type-default-version'
import { ActionSignalResourceRouter } from './action-signal-resource'
import { ActionStopStackSetOperationRouter } from './action-stop-stack-set-operation'
import { ActionTestTypeRouter } from './action-test-type'
import { ActionUpdateStackRouter } from './action-update-stack'
import { ActionUpdateStackInstancesRouter } from './action-update-stack-instances'
import { ActionUpdateStackSetRouter } from './action-update-stack-set'
import { ActionUpdateTerminationProtectionRouter } from './action-update-termination-protection'
import { ActionValidateTemplateRouter } from './action-validate-template'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionActivateOrganizationsAccess: ActionActivateOrganizationsAccessRouter,
  ActionActivateType: ActionActivateTypeRouter,
  ActionBatchDescribeTypeConfigurations: ActionBatchDescribeTypeConfigurationsRouter,
  ActionCancelUpdateStack: ActionCancelUpdateStackRouter,
  ActionContinueUpdateRollback: ActionContinueUpdateRollbackRouter,
  ActionCreateChangeSet: ActionCreateChangeSetRouter,
  ActionCreateStack: ActionCreateStackRouter,
  ActionCreateStackInstances: ActionCreateStackInstancesRouter,
  ActionCreateStackSet: ActionCreateStackSetRouter,
  ActionDeactivateOrganizationsAccess: ActionDeactivateOrganizationsAccessRouter,
  ActionDeactivateType: ActionDeactivateTypeRouter,
  ActionDeleteChangeSet: ActionDeleteChangeSetRouter,
  ActionDeleteStack: ActionDeleteStackRouter,
  ActionDeleteStackInstances: ActionDeleteStackInstancesRouter,
  ActionDeleteStackSet: ActionDeleteStackSetRouter,
  ActionDeregisterType: ActionDeregisterTypeRouter,
  ActionDescribeAccountLimits: ActionDescribeAccountLimitsRouter,
  ActionDescribeChangeSet: ActionDescribeChangeSetRouter,
  ActionDescribeChangeSetHooks: ActionDescribeChangeSetHooksRouter,
  ActionDescribeOrganizationsAccess: ActionDescribeOrganizationsAccessRouter,
  ActionDescribePublisher: ActionDescribePublisherRouter,
  ActionDescribeStackDriftDetectionStatus: ActionDescribeStackDriftDetectionStatusRouter,
  ActionDescribeStackEvents: ActionDescribeStackEventsRouter,
  ActionDescribeStackInstance: ActionDescribeStackInstanceRouter,
  ActionDescribeStackResource: ActionDescribeStackResourceRouter,
  ActionDescribeStackResourceDrifts: ActionDescribeStackResourceDriftsRouter,
  ActionDescribeStackResources: ActionDescribeStackResourcesRouter,
  ActionDescribeStackSet: ActionDescribeStackSetRouter,
  ActionDescribeStackSetOperation: ActionDescribeStackSetOperationRouter,
  ActionDescribeStacks: ActionDescribeStacksRouter,
  ActionDescribeType: ActionDescribeTypeRouter,
  ActionDescribeTypeRegistration: ActionDescribeTypeRegistrationRouter,
  ActionDetectStackDrift: ActionDetectStackDriftRouter,
  ActionDetectStackResourceDrift: ActionDetectStackResourceDriftRouter,
  ActionDetectStackSetDrift: ActionDetectStackSetDriftRouter,
  ActionEstimateTemplateCost: ActionEstimateTemplateCostRouter,
  ActionExecuteChangeSet: ActionExecuteChangeSetRouter,
  ActionGetStackPolicy: ActionGetStackPolicyRouter,
  ActionGetTemplate: ActionGetTemplateRouter,
  ActionGetTemplateSummary: ActionGetTemplateSummaryRouter,
  ActionImportStacksToStackSet: ActionImportStacksToStackSetRouter,
  ActionListChangeSets: ActionListChangeSetsRouter,
  ActionListExports: ActionListExportsRouter,
  ActionListImports: ActionListImportsRouter,
  ActionListStackInstanceResourceDrifts: ActionListStackInstanceResourceDriftsRouter,
  ActionListStackInstances: ActionListStackInstancesRouter,
  ActionListStackResources: ActionListStackResourcesRouter,
  ActionListStackSetOperationResults: ActionListStackSetOperationResultsRouter,
  ActionListStackSetOperations: ActionListStackSetOperationsRouter,
  ActionListStackSets: ActionListStackSetsRouter,
  ActionListStacks: ActionListStacksRouter,
  ActionListTypeRegistrations: ActionListTypeRegistrationsRouter,
  ActionListTypeVersions: ActionListTypeVersionsRouter,
  ActionListTypes: ActionListTypesRouter,
  ActionPublishType: ActionPublishTypeRouter,
  ActionRecordHandlerProgress: ActionRecordHandlerProgressRouter,
  ActionRegisterPublisher: ActionRegisterPublisherRouter,
  ActionRegisterType: ActionRegisterTypeRouter,
  ActionRollbackStack: ActionRollbackStackRouter,
  ActionSetStackPolicy: ActionSetStackPolicyRouter,
  ActionSetTypeConfiguration: ActionSetTypeConfigurationRouter,
  ActionSetTypeDefaultVersion: ActionSetTypeDefaultVersionRouter,
  ActionSignalResource: ActionSignalResourceRouter,
  ActionStopStackSetOperation: ActionStopStackSetOperationRouter,
  ActionTestType: ActionTestTypeRouter,
  ActionUpdateStack: ActionUpdateStackRouter,
  ActionUpdateStackInstances: ActionUpdateStackInstancesRouter,
  ActionUpdateStackSet: ActionUpdateStackSetRouter,
  ActionUpdateTerminationProtection: ActionUpdateTerminationProtectionRouter,
  ActionValidateTemplate: ActionValidateTemplateRouter,
})
