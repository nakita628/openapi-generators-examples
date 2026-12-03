import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddTagsToResourceRequestSchema,
  AddTagsToResourceResultSchema,
  AggregatorSchemaOnlySchema,
  AssociateOpsItemRelatedItemRequestSchema,
  AssociateOpsItemRelatedItemResponseSchema,
  AssociationExecutionFilterListSchema,
  AssociationExecutionIdSchema,
  AssociationExecutionTargetsFilterListSchema,
  AssociationFilterListSchema,
  AssociationIdSchema,
  AutomationExecutionFilterListSchema,
  AutomationExecutionIdSchema,
  BaselineIdSchema,
  BooleanSchema,
  CancelCommandRequestSchema,
  CancelCommandResultSchema,
  CancelMaintenanceWindowExecutionRequestSchema,
  CancelMaintenanceWindowExecutionResultSchema,
  CommandFilterListSchema,
  CommandIdSchema,
  ComplianceResourceIdListSchema,
  ComplianceResourceTypeListSchema,
  ComplianceStringFilterListSchema,
  CreateActivationRequestSchema,
  CreateActivationResultSchema,
  CreateAssociationBatchRequestSchema,
  CreateAssociationBatchResultSchema,
  CreateAssociationRequestSchema,
  CreateAssociationResultSchema,
  CreateDocumentRequestSchema,
  CreateDocumentResultSchema,
  CreateMaintenanceWindowRequestSchema,
  CreateMaintenanceWindowResultSchema,
  CreateOpsItemRequestSchema,
  CreateOpsItemResponseSchema,
  CreateOpsMetadataRequestSchema,
  CreateOpsMetadataResultSchema,
  CreatePatchBaselineRequestSchema,
  CreatePatchBaselineResultSchema,
  CreateResourceDataSyncRequestSchema,
  CreateResourceDataSyncResultSchema,
  DeleteActivationRequestSchema,
  DeleteActivationResultSchema,
  DeleteAssociationRequestSchema,
  DeleteAssociationResultSchema,
  DeleteDocumentRequestSchema,
  DeleteDocumentResultSchema,
  DeleteInventoryRequestSchema,
  DeleteInventoryResultSchema,
  DeleteMaintenanceWindowRequestSchema,
  DeleteMaintenanceWindowResultSchema,
  DeleteOpsMetadataRequestSchema,
  DeleteOpsMetadataResultSchema,
  DeleteParameterRequestSchema,
  DeleteParameterResultSchema,
  DeleteParametersRequestSchema,
  DeleteParametersResultSchema,
  DeletePatchBaselineRequestSchema,
  DeletePatchBaselineResultSchema,
  DeleteResourceDataSyncRequestSchema,
  DeleteResourceDataSyncResultSchema,
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  DeregisterManagedInstanceRequestSchema,
  DeregisterManagedInstanceResultSchema,
  DeregisterPatchBaselineForPatchGroupRequestSchema,
  DeregisterPatchBaselineForPatchGroupResultSchema,
  DeregisterTargetFromMaintenanceWindowRequestSchema,
  DeregisterTargetFromMaintenanceWindowResultSchema,
  DeregisterTaskFromMaintenanceWindowRequestSchema,
  DeregisterTaskFromMaintenanceWindowResultSchema,
  DescribeActivationsFilterListSchema,
  DescribeActivationsResultSchema,
  DescribeAssociationExecutionTargetsResultSchema,
  DescribeAssociationExecutionsResultSchema,
  DescribeAssociationRequestSchema,
  DescribeAssociationResultSchema,
  DescribeAutomationExecutionsResultSchema,
  DescribeAutomationStepExecutionsResultSchema,
  DescribeAvailablePatchesResultSchema,
  DescribeDocumentPermissionRequestSchema,
  DescribeDocumentPermissionResponseSchema,
  DescribeDocumentRequestSchema,
  DescribeDocumentResultSchema,
  DescribeEffectiveInstanceAssociationsResultSchema,
  DescribeEffectivePatchesForPatchBaselineResultSchema,
  DescribeInstanceAssociationsStatusResultSchema,
  DescribeInstanceInformationResultSchema,
  DescribeInstancePatchStatesForPatchGroupResultSchema,
  DescribeInstancePatchStatesResultSchema,
  DescribeInstancePatchesResultSchema,
  DescribeInventoryDeletionsResultSchema,
  DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  DescribeMaintenanceWindowExecutionTasksResultSchema,
  DescribeMaintenanceWindowExecutionsResultSchema,
  DescribeMaintenanceWindowScheduleResultSchema,
  DescribeMaintenanceWindowTargetsResultSchema,
  DescribeMaintenanceWindowTasksResultSchema,
  DescribeMaintenanceWindowsForTargetResultSchema,
  DescribeMaintenanceWindowsResultSchema,
  DescribeOpsItemsResponseSchema,
  DescribeParametersResultSchema,
  DescribePatchBaselinesResultSchema,
  DescribePatchGroupStateRequestSchema,
  DescribePatchGroupStateResultSchema,
  DescribePatchGroupsResultSchema,
  DescribePatchPropertiesResultSchema,
  DescribeSessionsResponseSchema,
  DisassociateOpsItemRelatedItemRequestSchema,
  DisassociateOpsItemRelatedItemResponseSchema,
  DocumentARNSchema,
  DocumentFilterListSchema,
  DocumentKeyValuesFilterListSchema,
  GetAutomationExecutionRequestSchema,
  GetAutomationExecutionResultSchema,
  GetCalendarStateRequestSchema,
  GetCalendarStateResponseSchema,
  GetCommandInvocationRequestSchema,
  GetCommandInvocationResultSchema,
  GetConnectionStatusRequestSchema,
  GetConnectionStatusResponseSchema,
  GetDefaultPatchBaselineRequestSchema,
  GetDefaultPatchBaselineResultSchema,
  GetDeployablePatchSnapshotForInstanceRequestSchema,
  GetDeployablePatchSnapshotForInstanceResultSchema,
  GetDocumentRequestSchema,
  GetDocumentResultSchema,
  GetInventoryResultSchema,
  GetInventorySchemaResultSchema,
  GetMaintenanceWindowExecutionRequestSchema,
  GetMaintenanceWindowExecutionResultSchema,
  GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
  GetMaintenanceWindowExecutionTaskInvocationResultSchema,
  GetMaintenanceWindowExecutionTaskRequestSchema,
  GetMaintenanceWindowExecutionTaskResultSchema,
  GetMaintenanceWindowRequestSchema,
  GetMaintenanceWindowResultSchema,
  GetMaintenanceWindowTaskRequestSchema,
  GetMaintenanceWindowTaskResultSchema,
  GetOpsItemRequestSchema,
  GetOpsItemResponseSchema,
  GetOpsMetadataRequestSchema,
  GetOpsMetadataResultSchema,
  GetOpsSummaryResultSchema,
  GetParameterHistoryResultSchema,
  GetParameterRequestSchema,
  GetParameterResultSchema,
  GetParametersByPathResultSchema,
  GetParametersRequestSchema,
  GetParametersResultSchema,
  GetPatchBaselineForPatchGroupRequestSchema,
  GetPatchBaselineForPatchGroupResultSchema,
  GetPatchBaselineRequestSchema,
  GetPatchBaselineResultSchema,
  GetResourcePoliciesResponseSchema,
  GetServiceSettingRequestSchema,
  GetServiceSettingResultSchema,
  InstanceIdListSchema,
  InstanceIdSchema,
  InstanceInformationFilterListSchema,
  InstanceInformationStringFilterListSchema,
  InstancePatchStateFilterListSchema,
  InventoryAggregatorListSchema,
  InventoryFilterListSchema,
  InventoryItemTypeNameFilterSchema,
  IsSubTypeSchemaSchema,
  LabelParameterVersionRequestSchema,
  LabelParameterVersionResultSchema,
  ListAssociationVersionsResultSchema,
  ListAssociationsResultSchema,
  ListCommandInvocationsResultSchema,
  ListCommandsResultSchema,
  ListComplianceItemsResultSchema,
  ListComplianceSummariesResultSchema,
  ListDocumentMetadataHistoryRequestSchema,
  ListDocumentMetadataHistoryResponseSchema,
  ListDocumentVersionsResultSchema,
  ListDocumentsResultSchema,
  ListInventoryEntriesRequestSchema,
  ListInventoryEntriesResultSchema,
  ListOpsItemEventsResponseSchema,
  ListOpsItemRelatedItemsResponseSchema,
  ListOpsMetadataResultSchema,
  ListResourceComplianceSummariesResultSchema,
  ListResourceDataSyncResultSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResultSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionTaskIdSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowResourceTypeSchema,
  ModifyDocumentPermissionRequestSchema,
  ModifyDocumentPermissionResponseSchema,
  OperatingSystemSchema,
  OpsAggregatorListSchema,
  OpsFilterListSchema,
  OpsItemEventFiltersSchema,
  OpsItemFiltersSchema,
  OpsItemIdSchema,
  OpsItemRelatedItemsFiltersSchema,
  OpsMetadataFilterListSchema,
  OpsResultAttributeListSchema,
  PSParameterNameSchema,
  ParameterStringFilterListSchema,
  ParametersFilterListSchema,
  PatchGroupSchema,
  PatchOrchestratorFilterListSchema,
  PatchPropertySchema,
  PatchSetSchema,
  PutComplianceItemsRequestSchema,
  PutComplianceItemsResultSchema,
  PutInventoryRequestSchema,
  PutInventoryResultSchema,
  PutParameterRequestSchema,
  PutParameterResultSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  RegisterDefaultPatchBaselineRequestSchema,
  RegisterDefaultPatchBaselineResultSchema,
  RegisterPatchBaselineForPatchGroupRequestSchema,
  RegisterPatchBaselineForPatchGroupResultSchema,
  RegisterTargetWithMaintenanceWindowRequestSchema,
  RegisterTargetWithMaintenanceWindowResultSchema,
  RegisterTaskWithMaintenanceWindowRequestSchema,
  RegisterTaskWithMaintenanceWindowResultSchema,
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
  ResetServiceSettingRequestSchema,
  ResetServiceSettingResultSchema,
  ResourceArnStringSchema,
  ResourceDataSyncNameSchema,
  ResourceDataSyncTypeSchema,
  ResultAttributeListSchema,
  ResumeSessionRequestSchema,
  ResumeSessionResponseSchema,
  SendAutomationSignalRequestSchema,
  SendAutomationSignalResultSchema,
  SendCommandRequestSchema,
  SendCommandResultSchema,
  SessionFilterListSchema,
  SessionStateSchema,
  StartAssociationsOnceRequestSchema,
  StartAssociationsOnceResultSchema,
  StartAutomationExecutionRequestSchema,
  StartAutomationExecutionResultSchema,
  StartChangeRequestExecutionRequestSchema,
  StartChangeRequestExecutionResultSchema,
  StartSessionRequestSchema,
  StartSessionResponseSchema,
  StepExecutionFilterListSchema,
  StopAutomationExecutionRequestSchema,
  StopAutomationExecutionResultSchema,
  TargetsSchema,
  TerminateSessionRequestSchema,
  TerminateSessionResponseSchema,
  UUIDSchema,
  UnlabelParameterVersionRequestSchema,
  UnlabelParameterVersionResultSchema,
  UpdateAssociationRequestSchema,
  UpdateAssociationResultSchema,
  UpdateAssociationStatusRequestSchema,
  UpdateAssociationStatusResultSchema,
  UpdateDocumentDefaultVersionRequestSchema,
  UpdateDocumentDefaultVersionResultSchema,
  UpdateDocumentMetadataRequestSchema,
  UpdateDocumentMetadataResponseSchema,
  UpdateDocumentRequestSchema,
  UpdateDocumentResultSchema,
  UpdateMaintenanceWindowRequestSchema,
  UpdateMaintenanceWindowResultSchema,
  UpdateMaintenanceWindowTargetRequestSchema,
  UpdateMaintenanceWindowTargetResultSchema,
  UpdateMaintenanceWindowTaskRequestSchema,
  UpdateMaintenanceWindowTaskResultSchema,
  UpdateManagedInstanceRoleRequestSchema,
  UpdateManagedInstanceRoleResultSchema,
  UpdateOpsItemRequestSchema,
  UpdateOpsItemResponseSchema,
  UpdateOpsMetadataRequestSchema,
  UpdateOpsMetadataResultSchema,
  UpdatePatchBaselineRequestSchema,
  UpdatePatchBaselineResultSchema,
  UpdateResourceDataSyncRequestSchema,
  UpdateResourceDataSyncResultSchema,
  UpdateServiceSettingRequestSchema,
  UpdateServiceSettingResultSchema,
} from './components'

export const contract = {
  postXAmzTargetAmazonSSMAddTagsToResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.AddTagsToResource',
      description:
        "<p>Adds or overwrites one or more tags for the specified resource. <i>Tags</i> are metadata that you can assign to your automations, documents, managed nodes, maintenance windows, Parameter Store parameters, and patch baselines. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. For example, you could define a set of tags for your account's managed nodes that helps you track each node's owner and stack level. For example:</p> <ul> <li> <p> <code>Key=Owner,Value=DbAdmin</code> </p> </li> <li> <p> <code>Key=Owner,Value=SysAdmin</code> </p> </li> <li> <p> <code>Key=Owner,Value=Dev</code> </p> </li> <li> <p> <code>Key=Stack,Value=Production</code> </p> </li> <li> <p> <code>Key=Stack,Value=Pre-Production</code> </p> </li> <li> <p> <code>Key=Stack,Value=Test</code> </p> </li> </ul> <p>Most resources can have a maximum of 50 tags. Automations can have a maximum of 5 tags.</p> <p>We recommend that you devise a set of tag keys that meets your needs for each resource type. Using a consistent set of tag keys makes it easier for you to manage your resources. You can search and filter the resources based on the tags you add. Tags don't have any semantic meaning to and are interpreted strictly as a string of characters.</p> <p>For more information about using tags with Amazon Elastic Compute Cloud (Amazon EC2) instances, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html\">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.</p>",
      successDescription: 'Success',
    })
    .input(AddTagsToResourceRequestSchema)
    .output(AddTagsToResourceResultSchema),
  postXAmzTargetAmazonSSMAssociateOpsItemRelatedItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem',
      description:
        'Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are capabilities of Amazon Web Services Systems Manager.',
      successDescription: 'Success',
    })
    .input(AssociateOpsItemRelatedItemRequestSchema)
    .output(AssociateOpsItemRelatedItemResponseSchema),
  postXAmzTargetAmazonSSMCancelCommand: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CancelCommand',
      description:
        'Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped.',
      successDescription: 'Success',
    })
    .input(CancelCommandRequestSchema)
    .output(CancelCommandResultSchema),
  postXAmzTargetAmazonSSMCancelMaintenanceWindowExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution',
      description:
        "Stops a maintenance window execution that is already in progress and cancels any tasks in the window that haven't already starting running. Tasks already in progress will continue to completion.",
      successDescription: 'Success',
    })
    .input(CancelMaintenanceWindowExecutionRequestSchema)
    .output(CancelMaintenanceWindowExecutionResultSchema),
  postXAmzTargetAmazonSSMCreateActivation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CreateActivation',
      description:
        '<p>Generates an activation code and activation ID you can use to register your on-premises servers, edge devices, or virtual machine (VM) with Amazon Web Services Systems Manager. Registering these machines with Systems Manager makes it possible to manage them using Systems Manager capabilities. You use the activation code and ID when installing SSM Agent on machines in your hybrid environment. For more information about requirements for managing on-premises machines using Systems Manager, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-managedinstances.html">Setting up Amazon Web Services Systems Manager for hybrid environments</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>Amazon Elastic Compute Cloud (Amazon EC2) instances, edge devices, and on-premises servers and VMs that are configured for Systems Manager are all called <i>managed nodes</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateActivationRequestSchema)
    .output(CreateActivationResultSchema),
  postXAmzTargetAmazonSSMCreateAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CreateAssociation',
      description:
        "A State Manager association defines the state that you want to maintain on your managed nodes. For example, an association can specify that anti-virus software must be installed and running on your managed nodes, or that certain ports must be closed. For static targets, the association specifies a schedule for when the configuration is reapplied. For dynamic targets, such as an Amazon Web Services resource group or an Amazon Web Services autoscaling group, State Manager, a capability of Amazon Web Services Systems Manager applies the configuration when new managed nodes are added to the group. The association also specifies actions to take when applying the configuration. For example, an association for anti-virus software might run once a day. If the software isn't installed, then State Manager installs it. If the software is installed, but the service isn't running, then the association might instruct State Manager to start the service. ",
      successDescription: 'Success',
    })
    .input(CreateAssociationRequestSchema)
    .output(CreateAssociationResultSchema),
  postXAmzTargetAmazonSSMCreateAssociationBatch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CreateAssociationBatch',
      description:
        '<p>Associates the specified Amazon Web Services Systems Manager document (SSM document) with the specified managed nodes or targets.</p> <p>When you associate a document with one or more managed nodes using IDs or tags, Amazon Web Services Systems Manager Agent (SSM Agent) running on the managed node processes the document and configures the node as specified.</p> <p>If you associate a document with a managed node that already has an associated document, the system returns the AssociationAlreadyExists exception.</p>',
      successDescription: 'Success',
    })
    .input(CreateAssociationBatchRequestSchema)
    .output(CreateAssociationBatchResultSchema),
  postXAmzTargetAmazonSSMCreateDocument: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CreateDocument',
      description:
        'Creates a Amazon Web Services Systems Manager (SSM document). An SSM document defines the actions that Systems Manager performs on your managed nodes. For more information about SSM documents, including information about supported schemas, features, and syntax, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-ssm-docs.html">Amazon Web Services Systems Manager Documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreateDocumentRequestSchema)
    .output(CreateDocumentResultSchema),
  postXAmzTargetAmazonSSMCreateMaintenanceWindow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow',
      description:
        '<p>Creates a new maintenance window.</p> <note> <p>The value you specify for <code>Duration</code> determines the specific end time for the maintenance window based on the time it begins. No maintenance window tasks are permitted to start after the resulting endtime minus the number of hours you specify for <code>Cutoff</code>. For example, if the maintenance window starts at 3 PM, the duration is three hours, and the value you specify for <code>Cutoff</code> is one hour, no maintenance window tasks can start after 5 PM.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateMaintenanceWindowRequestSchema)
    .output(CreateMaintenanceWindowResultSchema),
  postXAmzTargetAmazonSSMCreateOpsItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CreateOpsItem',
      description:
        '<p>Creates a new OpsItem. You must have permission in Identity and Access Management (IAM) to create a new OpsItem. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">Amazon Web Services Systems Manager OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(CreateOpsItemRequestSchema)
    .output(CreateOpsItemResponseSchema),
  postXAmzTargetAmazonSSMCreateOpsMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CreateOpsMetadata',
      description:
        'If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type.',
      successDescription: 'Success',
    })
    .input(CreateOpsMetadataRequestSchema)
    .output(CreateOpsMetadataResultSchema),
  postXAmzTargetAmazonSSMCreatePatchBaseline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CreatePatchBaseline',
      description:
        '<p>Creates a patch baseline.</p> <note> <p>For information about valid key-value pairs in <code>PatchFilters</code> for each supported operating system type, see <a>PatchFilter</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreatePatchBaselineRequestSchema)
    .output(CreatePatchBaselineResultSchema),
  postXAmzTargetAmazonSSMCreateResourceDataSync: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.CreateResourceDataSync',
      description:
        '<p>A resource data sync helps you view data from multiple sources in a single location. Amazon Web Services Systems Manager offers two types of resource data sync: <code>SyncToDestination</code> and <code>SyncFromSource</code>.</p> <p>You can configure Systems Manager Inventory to use the <code>SyncToDestination</code> type to synchronize Inventory data from multiple Amazon Web Services Regions to a single Amazon Simple Storage Service (Amazon S3) bucket. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-inventory-datasync.html">Configuring resource data sync for Inventory</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>You can configure Systems Manager Explorer to use the <code>SyncFromSource</code> type to synchronize operational work items (OpsItems) and operational data (OpsData) from multiple Amazon Web Services Regions to a single Amazon S3 bucket. This type can synchronize OpsItems and OpsData from multiple Amazon Web Services accounts and Amazon Web Services Regions or <code>EntireOrganization</code> by using Organizations. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/Explorer-resource-data-sync.html">Setting up Systems Manager Explorer to display data from multiple accounts and Regions</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>A resource data sync is an asynchronous operation that returns immediately. After a successful initial sync is completed, the system continuously syncs data. To check the status of a sync, use the <a>ListResourceDataSync</a>.</p> <note> <p>By default, data isn\'t encrypted in Amazon S3. We strongly recommend that you enable encryption in Amazon S3 to ensure secure data storage. We also recommend that you secure access to the Amazon S3 bucket by creating a restrictive bucket policy. </p> </note>',
      successDescription: 'Success',
    })
    .input(CreateResourceDataSyncRequestSchema)
    .output(CreateResourceDataSyncResultSchema),
  postXAmzTargetAmazonSSMDeleteActivation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteActivation',
      description:
        "Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes.",
      successDescription: 'Success',
    })
    .input(DeleteActivationRequestSchema)
    .output(DeleteActivationResultSchema),
  postXAmzTargetAmazonSSMDeleteAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteAssociation',
      description:
        "<p>Disassociates the specified Amazon Web Services Systems Manager document (SSM document) from the specified managed node. If you created the association by using the <code>Targets</code> parameter, then you must delete the association by using the association ID.</p> <p>When you disassociate a document from a managed node, it doesn't change the configuration of the node. To change the configuration state of a managed node after you disassociate a document, you must create a new document with the desired configuration and associate it with the node.</p>",
      successDescription: 'Success',
    })
    .input(DeleteAssociationRequestSchema)
    .output(DeleteAssociationResultSchema),
  postXAmzTargetAmazonSSMDeleteDocument: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteDocument',
      description:
        '<p>Deletes the Amazon Web Services Systems Manager document (SSM document) and all managed node associations to the document.</p> <p>Before you delete the document, we recommend that you use <a>DeleteAssociation</a> to disassociate all managed nodes that are associated with the document.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDocumentRequestSchema)
    .output(DeleteDocumentResultSchema),
  postXAmzTargetAmazonSSMDeleteInventory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteInventory',
      description:
        'Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema.',
      successDescription: 'Success',
    })
    .input(DeleteInventoryRequestSchema)
    .output(DeleteInventoryResultSchema),
  postXAmzTargetAmazonSSMDeleteMaintenanceWindow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow',
      description: 'Deletes a maintenance window.',
      successDescription: 'Success',
    })
    .input(DeleteMaintenanceWindowRequestSchema)
    .output(DeleteMaintenanceWindowResultSchema),
  postXAmzTargetAmazonSSMDeleteOpsMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteOpsMetadata',
      description: 'Delete OpsMetadata related to an application.',
      successDescription: 'Success',
    })
    .input(DeleteOpsMetadataRequestSchema)
    .output(DeleteOpsMetadataResultSchema),
  postXAmzTargetAmazonSSMDeleteParameter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteParameter',
      description:
        'Delete a parameter from the system. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
      successDescription: 'Success',
    })
    .input(DeleteParameterRequestSchema)
    .output(DeleteParameterResultSchema),
  postXAmzTargetAmazonSSMDeleteParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteParameters',
      description:
        'Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
      successDescription: 'Success',
    })
    .input(DeleteParametersRequestSchema)
    .output(DeleteParametersResultSchema),
  postXAmzTargetAmazonSSMDeletePatchBaseline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeletePatchBaseline',
      description: 'Deletes a patch baseline.',
      successDescription: 'Success',
    })
    .input(DeletePatchBaselineRequestSchema)
    .output(DeletePatchBaselineResultSchema),
  postXAmzTargetAmazonSSMDeleteResourceDataSync: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteResourceDataSync',
      description:
        "Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data.",
      successDescription: 'Success',
    })
    .input(DeleteResourceDataSyncRequestSchema)
    .output(DeleteResourceDataSyncResultSchema),
  postXAmzTargetAmazonSSMDeleteResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeleteResourcePolicy',
      description:
        'Deletes a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
      successDescription: 'Success',
    })
    .input(DeleteResourcePolicyRequestSchema)
    .output(DeleteResourcePolicyResponseSchema),
  postXAmzTargetAmazonSSMDeregisterManagedInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeregisterManagedInstance',
      description:
        "Removes the server or virtual machine from the list of registered servers. You can reregister the node again at any time. If you don't plan to use Run Command on the server, we suggest uninstalling SSM Agent first.",
      successDescription: 'Success',
    })
    .input(DeregisterManagedInstanceRequestSchema)
    .output(DeregisterManagedInstanceResultSchema),
  postXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
      description: 'Removes a patch group from a patch baseline.',
      successDescription: 'Success',
    })
    .input(DeregisterPatchBaselineForPatchGroupRequestSchema)
    .output(DeregisterPatchBaselineForPatchGroupResultSchema),
  postXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
      description: 'Removes a target from a maintenance window.',
      successDescription: 'Success',
    })
    .input(DeregisterTargetFromMaintenanceWindowRequestSchema)
    .output(DeregisterTargetFromMaintenanceWindowResultSchema),
  postXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow',
      description: 'Removes a task from a maintenance window.',
      successDescription: 'Success',
    })
    .input(DeregisterTaskFromMaintenanceWindowRequestSchema)
    .output(DeregisterTaskFromMaintenanceWindowResultSchema),
  postXAmzTargetAmazonSSMDescribeActivations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeActivations',
      description:
        'Describes details about the activation, such as the date and time the activation was created, its expiration date, the Identity and Access Management (IAM) role assigned to the managed nodes in the activation, and the number of nodes registered by using this activation.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            DescribeActivationsFilterListSchema,
            z.any().meta({ description: 'A filter to view information about your activations.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeActivationsResultSchema),
  postXAmzTargetAmazonSSMDescribeAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeAssociation',
      description:
        'Describes the association for the specified target or managed node. If you created the association by using the <code>Targets</code> parameter, then you must retrieve the association by using the association ID.',
      successDescription: 'Success',
    })
    .input(DescribeAssociationRequestSchema)
    .output(DescribeAssociationResultSchema),
  postXAmzTargetAmazonSSMDescribeAssociationExecutionTargets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
      description: 'Views information about a specific execution of a specific association.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AssociationId: z.intersection(
          AssociationIdSchema,
          z
            .any()
            .meta({
              description:
                'The association ID that includes the execution for which you want to view details.',
            }),
        ),
        ExecutionId: z.intersection(
          AssociationExecutionIdSchema,
          z.any().meta({ description: 'The execution ID for which you want to view details.' }),
        ),
        Filters: z
          .intersection(
            AssociationExecutionTargetsFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAssociationExecutionTargetsResultSchema),
  postXAmzTargetAmazonSSMDescribeAssociationExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions',
      description: 'Views all executions for a specific association ID. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AssociationId: z.intersection(
          AssociationIdSchema,
          z
            .any()
            .meta({
              description:
                'The association ID for which you want to view execution history details.',
            }),
        ),
        Filters: z
          .intersection(
            AssociationExecutionFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAssociationExecutionsResultSchema),
  postXAmzTargetAmazonSSMDescribeAutomationExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions',
      description: 'Provides details about all active and terminated Automation executions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            AutomationExecutionFilterListSchema,
            z
              .any()
              .meta({
                description: 'Filters used to limit the scope of executions that are requested.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAutomationExecutionsResultSchema),
  postXAmzTargetAmazonSSMDescribeAutomationStepExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions',
      description:
        'Information about all active and terminated step executions in an Automation workflow.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AutomationExecutionId: z.intersection(
          AutomationExecutionIdSchema,
          z
            .any()
            .meta({
              description:
                'The Automation execution ID for which you want step execution descriptions.',
            }),
        ),
        Filters: z
          .intersection(
            StepExecutionFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more filters to limit the number of step executions returned by the request.',
              }),
          )
          .exactOptional(),
        ReverseOrder: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "Indicates whether to list step executions in reverse order by start time. The default value is 'false'.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAutomationStepExecutionsResultSchema),
  postXAmzTargetAmazonSSMDescribeAvailablePatches: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeAvailablePatches',
      description: 'Lists all patches eligible to be included in a patch baseline.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            PatchOrchestratorFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Each element in the array is a structure containing a key-value pair.</p> <p> <b>Windows Server</b> </p> <p>Supported keys for Windows Server managed node patches include the following:</p> <ul> <li> <p> <b> <code>PATCH_SET</code> </b> </p> <p>Sample values: <code>OS</code> | <code>APPLICATION</code> </p> </li> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>WindowsServer2012</code> | <code>Office 2010</code> | <code>MicrosoftDefenderAntivirus</code> </p> </li> <li> <p> <b> <code>PRODUCT_FAMILY</code> </b> </p> <p>Sample values: <code>Windows</code> | <code>Office</code> </p> </li> <li> <p> <b> <code>MSRC_SEVERITY</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>Important</code> | <code>Moderate</code> </p> </li> <li> <p> <b> <code>CLASSIFICATION</code> </b> </p> <p>Sample values: <code>ServicePacks</code> | <code>SecurityUpdates</code> | <code>DefinitionUpdates</code> </p> </li> <li> <p> <b> <code>PATCH_ID</code> </b> </p> <p>Sample values: <code>KB123456</code> | <code>KB4516046</code> </p> </li> </ul> <p> <b>Linux</b> </p> <important> <p>When specifying filters for Linux patches, you must specify a key-pair for <code>PRODUCT</code>. For example, using the Command Line Interface (CLI), the following command fails:</p> <p> <code>aws ssm describe-available-patches --filters Key=CVE_ID,Values=CVE-2018-3615</code> </p> <p>However, the following command succeeds:</p> <p> <code>aws ssm describe-available-patches --filters Key=PRODUCT,Values=AmazonLinux2018.03 Key=CVE_ID,Values=CVE-2018-3615</code> </p> </important> <p>Supported keys for Linux managed node patches include the following:</p> <ul> <li> <p> <b> <code>PRODUCT</code> </b> </p> <p>Sample values: <code>AmazonLinux2018.03</code> | <code>AmazonLinux2.0</code> </p> </li> <li> <p> <b> <code>NAME</code> </b> </p> <p>Sample values: <code>kernel-headers</code> | <code>samba-python</code> | <code>php</code> </p> </li> <li> <p> <b> <code>SEVERITY</code> </b> </p> <p>Sample values: <code>Critical</code> | <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>EPOCH</code> </b> </p> <p>Sample values: <code>0</code> | <code>1</code> </p> </li> <li> <p> <b> <code>VERSION</code> </b> </p> <p>Sample values: <code>78.6.1</code> | <code>4.10.16</code> </p> </li> <li> <p> <b> <code>RELEASE</code> </b> </p> <p>Sample values: <code>9.56.amzn1</code> | <code>1.amzn2</code> </p> </li> <li> <p> <b> <code>ARCH</code> </b> </p> <p>Sample values: <code>i686</code> | <code>x86_64</code> </p> </li> <li> <p> <b> <code>REPOSITORY</code> </b> </p> <p>Sample values: <code>Core</code> | <code>Updates</code> </p> </li> <li> <p> <b> <code>ADVISORY_ID</code> </b> </p> <p>Sample values: <code>ALAS-2018-1058</code> | <code>ALAS2-2021-1594</code> </p> </li> <li> <p> <b> <code>CVE_ID</code> </b> </p> <p>Sample values: <code>CVE-2018-3615</code> | <code>CVE-2020-1472</code> </p> </li> <li> <p> <b> <code>BUGZILLA_ID</code> </b> </p> <p>Sample values: <code>1463241</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAvailablePatchesResultSchema),
  postXAmzTargetAmazonSSMDescribeDocument: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeDocument',
      description:
        'Describes the specified Amazon Web Services Systems Manager document (SSM document).',
      successDescription: 'Success',
    })
    .input(DescribeDocumentRequestSchema)
    .output(DescribeDocumentResultSchema),
  postXAmzTargetAmazonSSMDescribeDocumentPermission: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeDocumentPermission',
      description:
        "Describes the permissions for a Amazon Web Services Systems Manager document (SSM document). If you created the document, you are the owner. If a document is shared, it can either be shared privately (by specifying a user's Amazon Web Services account ID) or publicly (<i>All</i>). ",
      successDescription: 'Success',
    })
    .input(DescribeDocumentPermissionRequestSchema)
    .output(DescribeDocumentPermissionResponseSchema),
  postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
      description: 'All associations for the managed node(s).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z.intersection(
          InstanceIdSchema,
          z
            .any()
            .meta({
              description: 'The managed node ID for which you want to view all associations.',
            }),
        ),
      }),
    )
    .output(DescribeEffectiveInstanceAssociationsResultSchema),
  postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaseline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
      description:
        'Retrieves the current effective patches (the patch and the approval state) for the specified patch baseline. Applies to patch baselines for Windows only.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        BaselineId: z.intersection(
          BaselineIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the patch baseline to retrieve the effective patches for.',
            }),
        ),
      }),
    )
    .output(DescribeEffectivePatchesForPatchBaselineResultSchema),
  postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
      description: 'The status of the associations for the managed node(s).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z.intersection(
          InstanceIdSchema,
          z
            .any()
            .meta({
              description:
                'The managed node IDs for which you want association status information.',
            }),
        ),
      }),
    )
    .output(DescribeInstanceAssociationsStatusResultSchema),
  postXAmzTargetAmazonSSMDescribeInstanceInformation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeInstanceInformation',
      description:
        "<p>Provides information about one or more of your managed nodes, including the operating system platform, SSM Agent version, association status, and IP address. This operation does not return information for nodes that are either Stopped or Terminated.</p> <p>If you specify one or more node IDs, the operation returns information for those managed nodes. If you don't specify node IDs, it returns information for all your managed nodes. If you specify a node ID that isn't valid or a node that you don't own, you receive an error.</p> <note> <p>The <code>IamRole</code> field returned for this API operation is the Identity and Access Management (IAM) role assigned to on-premises managed nodes. This operation does not return the IAM role for EC2 instances.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceInformationFilterList: z
          .intersection(
            InstanceInformationFilterListSchema,
            z
              .any()
              .meta({
                description:
                  "<p>This is a legacy method. We recommend that you don't use this method. Instead, use the <code>Filters</code> data type. <code>Filters</code> enables you to return node information by filtering based on tags applied to managed nodes.</p> <note> <p>Attempting to use <code>InstanceInformationFilterList</code> and <code>Filters</code> leads to an exception error. </p> </note>",
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            InstanceInformationStringFilterListSchema,
            z
              .any()
              .meta({
                description:
                  "One or more filters. Use a filter to return a more specific list of managed nodes. You can filter based on tags applied to your managed nodes. Tag filters can't be combined with other filter types. Use this <code>Filters</code> data type instead of <code>InstanceInformationFilterList</code>, which is deprecated.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeInstanceInformationResultSchema),
  postXAmzTargetAmazonSSMDescribeInstancePatchStates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
      description: 'Retrieves the high-level patch state of one or more managed nodes.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceIds: z.intersection(
          InstanceIdListSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the managed node for which patch state information should be retrieved.',
            }),
        ),
      }),
    )
    .output(DescribeInstancePatchStatesResultSchema),
  postXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup',
      description:
        'Retrieves the high-level patch state for the managed nodes in the specified patch group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PatchGroup: z.intersection(
          PatchGroupSchema,
          z
            .any()
            .meta({
              description:
                'The name of the patch group for which the patch state information should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            InstancePatchStateFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key (string between 1 and 200 characters)</p> </li> <li> <p>Values (array containing a single string)</p> </li> <li> <p>Type (string "Equal", "NotEqual", "LessThan", "GreaterThan")</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeInstancePatchStatesForPatchGroupResultSchema),
  postXAmzTargetAmazonSSMDescribeInstancePatches: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeInstancePatches',
      description:
        'Retrieves information about the patches on the specified managed node and their state relative to the patch baseline being used for the node.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z.intersection(
          InstanceIdSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the managed node whose patch state information should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            PatchOrchestratorFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribeInstancePatches</code>include the following:</p> <ul> <li> <p> <b> <code>Classification</code> </b> </p> <p>Sample values: <code>Security</code> | <code>SecurityUpdates</code> </p> </li> <li> <p> <b> <code>KBId</code> </b> </p> <p>Sample values: <code>KB4480056</code> | <code>java-1.7.0-openjdk.x86_64</code> </p> </li> <li> <p> <b> <code>Severity</code> </b> </p> <p>Sample values: <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>State</code> </b> </p> <p>Sample values: <code>Installed</code> | <code>InstalledOther</code> | <code>InstalledPendingReboot</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeInstancePatchesResultSchema),
  postXAmzTargetAmazonSSMDescribeInventoryDeletions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
      description: 'Describes a specific delete inventory operation.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DeletionId: z
          .intersection(
            UUIDSchema,
            z
              .any()
              .meta({
                description:
                  'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeInventoryDeletionsResultSchema),
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
      description:
        'Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WindowExecutionId: z.intersection(
          MaintenanceWindowExecutionIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the maintenance window execution the task is part of.',
            }),
        ),
        TaskId: z.intersection(
          MaintenanceWindowExecutionTaskIdSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the specific task in the maintenance window task that should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional filters used to scope down the returned task invocations. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema),
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
      description: 'For a given maintenance window execution, lists the tasks that were run.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WindowExecutionId: z.intersection(
          MaintenanceWindowExecutionIdSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the maintenance window execution whose task executions should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional filters used to scope down the returned tasks. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowExecutionTasksResultSchema),
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions',
      description:
        'Lists the executions of a maintenance window. This includes information about when the maintenance window was scheduled to be active, and information about tasks registered and run with the maintenance window.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WindowId: z.intersection(
          MaintenanceWindowIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the maintenance window whose executions should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key. A string between 1 and 128 characters. Supported keys include <code>ExecutedBefore</code> and <code>ExecutedAfter</code>.</p> </li> <li> <p>Values. An array of strings, each between 1 and 256 characters. Supported values are date/time strings in a valid ISO 8601 date/time format, such as <code>2021-11-04T05:00:00Z</code>.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowExecutionsResultSchema),
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
      description: 'Retrieves information about upcoming executions of a maintenance window.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WindowId: z
          .intersection(
            MaintenanceWindowIdSchema,
            z
              .any()
              .meta({
                description: 'The ID of the maintenance window to retrieve information about.',
              }),
          )
          .exactOptional(),
        Targets: z
          .intersection(
            TargetsSchema,
            z
              .any()
              .meta({
                description: 'The managed node ID or key-value pair to retrieve information about.',
              }),
          )
          .exactOptional(),
        ResourceType: z
          .intersection(
            MaintenanceWindowResourceTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            PatchOrchestratorFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowScheduleResultSchema),
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets',
      description: 'Lists the targets registered with the maintenance window.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WindowId: z.intersection(
          MaintenanceWindowIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the maintenance window whose targets should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional filters that can be used to narrow down the scope of the returned window targets. The supported filter keys are <code>Type</code>, <code>WindowTargetId</code>, and <code>OwnerInformation</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowTargetsResultSchema),
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks',
      description:
        "<p>Lists the tasks in a maintenance window.</p> <note> <p>For maintenance window tasks without a specified target, you can't supply values for <code>--max-errors</code> and <code>--max-concurrency</code>. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. These values don't affect the running of your task and can be ignored.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WindowId: z.intersection(
          MaintenanceWindowIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the maintenance window whose tasks should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional filters used to narrow down the scope of the returned tasks. The supported filter keys are <code>WindowTaskId</code>, <code>TaskArn</code>, <code>Priority</code>, and <code>TaskType</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowTasksResultSchema),
  postXAmzTargetAmazonSSMDescribeMaintenanceWindows: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows',
      description: 'Retrieves the maintenance windows in an Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional filters used to narrow down the scope of the returned maintenance windows. Supported filter keys are <code>Name</code> and <code>Enabled</code>. For example, <code>Name=MyMaintenanceWindow</code> and <code>Enabled=True</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowsResultSchema),
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTarget: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
      description:
        'Retrieves information about the maintenance window targets or tasks that a managed node is associated with.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Targets: z.intersection(
          TargetsSchema,
          z
            .any()
            .meta({
              description: 'The managed node ID or key-value pair to retrieve information about.',
            }),
        ),
        ResourceType: z.intersection(
          MaintenanceWindowResourceTypeSchema,
          z
            .any()
            .meta({
              description:
                'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
            }),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowsForTargetResultSchema),
  postXAmzTargetAmazonSSMDescribeOpsItems: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeOpsItems',
      description:
        '<p>Query a set of OpsItems. You must have permission in Identity and Access Management (IAM) to query a list of OpsItems. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OpsItemFilters: z
          .intersection(
            OpsItemFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more filters to limit the response.</p> <ul> <li> <p>Key: CreatedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: LastModifiedBy</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: LastModifiedTime</p> <p>Operations: GreaterThan, LessThan</p> </li> <li> <p>Key: Priority</p> <p>Operations: Equals</p> </li> <li> <p>Key: Source</p> <p>Operations: Contains, Equals</p> </li> <li> <p>Key: Status</p> <p>Operations: Equals</p> </li> <li> <p>Key: Title*</p> <p>Operations: Equals,Contains</p> </li> <li> <p>Key: OperationalData**</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataKey</p> <p>Operations: Equals</p> </li> <li> <p>Key: OperationalDataValue</p> <p>Operations: Equals, Contains</p> </li> <li> <p>Key: OpsItemId</p> <p>Operations: Equals</p> </li> <li> <p>Key: ResourceId</p> <p>Operations: Contains</p> </li> <li> <p>Key: AutomationId</p> <p>Operations: Equals</p> </li> <li> <p>Key: AccountId</p> <p>Operations: Equals</p> </li> </ul> <p>*The Equals operator for Title matches the first 100 characters. If you specify more than 100 characters, they system returns an error that the filter value exceeds the length limit.</p> <p>**If you filter the response by using the OperationalData operator, specify a key-value pair by using the following JSON format: {"key":"key_name","value":"a_value"}</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeOpsItemsResponseSchema),
  postXAmzTargetAmazonSSMDescribeParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeParameters',
      description:
        '<p>Get information about a parameter.</p> <p>Request results are returned on a best-effort basis. If you specify <code>MaxResults</code> in the request, the response includes information up to the limit specified. The number of items returned, however, can be between zero and the value of <code>MaxResults</code>. If the service reaches an internal limit while processing the results, it stops the operation and returns the matching values up to that point and a <code>NextToken</code>. You can specify the <code>NextToken</code> in a subsequent call to get the next set of results.</p> <important> <p>If you change the KMS key alias for the KMS key used to encrypt a parameter, then you must also update the key alias the parameter uses to reference KMS. Otherwise, <code>DescribeParameters</code> retrieves whatever the original key alias was referencing.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ParametersFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'This data type is deprecated. Instead, use <code>ParameterFilters</code>.',
              }),
          )
          .exactOptional(),
        ParameterFilters: z
          .intersection(
            ParameterStringFilterListSchema,
            z.any().meta({ description: 'Filters to limit the request results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeParametersResultSchema),
  postXAmzTargetAmazonSSMDescribePatchBaselines: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribePatchBaselines',
      description: 'Lists the patch baselines in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            PatchOrchestratorFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchBaselines</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code> </p> </li> <li> <p> <b> <code>OWNER</code> </b> </p> <p>Sample values: <code>AWS</code> | <code>Self</code> </p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribePatchBaselinesResultSchema),
  postXAmzTargetAmazonSSMDescribePatchGroupState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribePatchGroupState',
      description:
        'Returns high-level aggregated patch compliance state information for a patch group.',
      successDescription: 'Success',
    })
    .input(DescribePatchGroupStateRequestSchema)
    .output(DescribePatchGroupStateResultSchema),
  postXAmzTargetAmazonSSMDescribePatchGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribePatchGroups',
      description: 'Lists all patch groups that have been registered with patch baselines.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            PatchOrchestratorFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchGroups</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code>.</p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribePatchGroupsResultSchema),
  postXAmzTargetAmazonSSMDescribePatchProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribePatchProperties',
      description:
        '<p>Lists the properties of available patches organized by product, product family, classification, severity, and other properties of available patches. You can use the reported properties in the filters you specify in requests for operations such as <a>CreatePatchBaseline</a>, <a>UpdatePatchBaseline</a>, <a>DescribeAvailablePatches</a>, and <a>DescribePatchBaselines</a>.</p> <p>The following section lists the properties that can be used in filters for each major operating system type:</p> <dl> <dt>AMAZON_LINUX</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>CLASSIFICATION</code> | <code>SEVERITY</code> </p> </dd> <dt>AMAZON_LINUX_2</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>CLASSIFICATION</code> | <code>SEVERITY</code> </p> </dd> <dt>CENTOS</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>CLASSIFICATION</code> | <code>SEVERITY</code> </p> </dd> <dt>DEBIAN</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>PRIORITY</code> </p> </dd> <dt>MACOS</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>CLASSIFICATION</code> </p> </dd> <dt>ORACLE_LINUX</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>CLASSIFICATION</code> | <code>SEVERITY</code> </p> </dd> <dt>REDHAT_ENTERPRISE_LINUX</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>CLASSIFICATION</code> | <code>SEVERITY</code> </p> </dd> <dt>SUSE</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>CLASSIFICATION</code> | <code>SEVERITY</code> </p> </dd> <dt>UBUNTU</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>PRIORITY</code> </p> </dd> <dt>WINDOWS</dt> <dd> <p>Valid properties: <code>PRODUCT</code> | <code>PRODUCT_FAMILY</code> | <code>CLASSIFICATION</code> | <code>MSRC_SEVERITY</code> </p> </dd> </dl>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OperatingSystem: z.intersection(
          OperatingSystemSchema,
          z.any().meta({ description: 'The operating system type for which to list patches.' }),
        ),
        Property: z.intersection(
          PatchPropertySchema,
          z
            .any()
            .meta({ description: 'The patch property for which you want to view patch details. ' }),
        ),
        PatchSet: z
          .intersection(
            PatchSetSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether to list patches for the Windows operating system or for applications released by Microsoft. Not applicable for the Linux or macOS operating systems.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribePatchPropertiesResultSchema),
  postXAmzTargetAmazonSSMDescribeSessions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DescribeSessions',
      description:
        'Retrieves a list of all active sessions (both connected and disconnected) or terminated sessions from the past 30 days.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        State: z.intersection(
          SessionStateSchema,
          z
            .any()
            .meta({
              description:
                'The session status to retrieve a list of sessions for. For example, "Active".',
            }),
        ),
        Filters: z
          .intersection(
            SessionFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more filters to limit the type of sessions returned by the request.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeSessionsResponseSchema),
  postXAmzTargetAmazonSSMDisassociateOpsItemRelatedItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem',
      description:
        'Deletes the association between an OpsItem and a related item. For example, this API operation can delete an Incident Manager incident from an OpsItem. Incident Manager is a capability of Amazon Web Services Systems Manager.',
      successDescription: 'Success',
    })
    .input(DisassociateOpsItemRelatedItemRequestSchema)
    .output(DisassociateOpsItemRelatedItemResponseSchema),
  postXAmzTargetAmazonSSMGetAutomationExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetAutomationExecution',
      description: 'Get detailed information about a particular Automation execution.',
      successDescription: 'Success',
    })
    .input(GetAutomationExecutionRequestSchema)
    .output(GetAutomationExecutionResultSchema),
  postXAmzTargetAmazonSSMGetCalendarState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetCalendarState',
      description:
        '<p>Gets the state of a Amazon Web Services Systems Manager change calendar at the current time or a specified time. If you specify a time, <code>GetCalendarState</code> returns the state of the calendar at that specific time, and returns the next time that the change calendar state will transition. If you don\'t specify a time, <code>GetCalendarState</code> uses the current time. Change Calendar entries have two possible states: <code>OPEN</code> or <code>CLOSED</code>.</p> <p>If you specify more than one calendar in a request, the command returns the status of <code>OPEN</code> only if all calendars in the request are open. If one or more calendars in the request are closed, the status returned is <code>CLOSED</code>.</p> <p>For more information about Change Calendar, a capability of Amazon Web Services Systems Manager, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar.html">Amazon Web Services Systems Manager Change Calendar</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetCalendarStateRequestSchema)
    .output(GetCalendarStateResponseSchema),
  postXAmzTargetAmazonSSMGetCommandInvocation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetCommandInvocation',
      description:
        '<p>Returns detailed information about command execution for an invocation or plugin.</p> <p> <code>GetCommandInvocation</code> only gives the execution status of a plugin in a document. To get the command execution status on a specific managed node, use <a>ListCommandInvocations</a>. To get the command execution status across managed nodes, use <a>ListCommands</a>.</p>',
      successDescription: 'Success',
    })
    .input(GetCommandInvocationRequestSchema)
    .output(GetCommandInvocationResultSchema),
  postXAmzTargetAmazonSSMGetConnectionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetConnectionStatus',
      description:
        'Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections.',
      successDescription: 'Success',
    })
    .input(GetConnectionStatusRequestSchema)
    .output(GetConnectionStatusResponseSchema),
  postXAmzTargetAmazonSSMGetDefaultPatchBaseline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline',
      description:
        "<p>Retrieves the default patch baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system.</p> <p>If you don't specify an operating system value, the default patch baseline for Windows is returned.</p>",
      successDescription: 'Success',
    })
    .input(GetDefaultPatchBaselineRequestSchema)
    .output(GetDefaultPatchBaselineResultSchema),
  postXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance',
      description:
        '<p>Retrieves the current snapshot for the patch baseline the managed node uses. This API is primarily used by the <code>AWS-RunPatchBaseline</code> Systems Manager document (SSM document).</p> <note> <p>If you run the command locally, such as with the Command Line Interface (CLI), the system attempts to use your local Amazon Web Services credentials and the operation fails. To avoid this, you can run the command in the Amazon Web Services Systems Manager console. Use Run Command, a capability of Amazon Web Services Systems Manager, with an SSM document that enables you to target a managed node with a script or command. For example, run the command using the <code>AWS-RunShellScript</code> document or the <code>AWS-RunPowerShellScript</code> document.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetDeployablePatchSnapshotForInstanceRequestSchema)
    .output(GetDeployablePatchSnapshotForInstanceResultSchema),
  postXAmzTargetAmazonSSMGetDocument: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetDocument',
      description:
        'Gets the contents of the specified Amazon Web Services Systems Manager document (SSM document).',
      successDescription: 'Success',
    })
    .input(GetDocumentRequestSchema)
    .output(GetDocumentResultSchema),
  postXAmzTargetAmazonSSMGetInventory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetInventory',
      description:
        'Query inventory information. This includes managed node status, such as <code>Stopped</code> or <code>Terminated</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            InventoryFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more filters. Use a filter to return a more specific list of results.',
              }),
          )
          .exactOptional(),
        Aggregators: z
          .intersection(
            InventoryAggregatorListSchema,
            z
              .any()
              .meta({
                description:
                  'Returns counts of inventory types based on one or more expressions. For example, if you aggregate by using an expression that uses the <code>AWS:InstanceInformation.PlatformType</code> type, you can see a count of how many Windows and Linux managed nodes exist in your inventoried fleet.',
              }),
          )
          .exactOptional(),
        ResultAttributes: z
          .intersection(
            ResultAttributeListSchema,
            z.any().meta({ description: 'The list of inventory item types to return.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetInventoryResultSchema),
  postXAmzTargetAmazonSSMGetInventorySchema: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetInventorySchema',
      description:
        'Return a list of inventory type names for the account, or return a list of attribute names for a specific Inventory item type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TypeName: z
          .intersection(
            InventoryItemTypeNameFilterSchema,
            z.any().meta({ description: 'The type of inventory item to return.' }),
          )
          .exactOptional(),
        Aggregator: z
          .intersection(
            AggregatorSchemaOnlySchema,
            z
              .any()
              .meta({
                description:
                  'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
              }),
          )
          .exactOptional(),
        SubType: z
          .intersection(
            IsSubTypeSchemaSchema,
            z
              .any()
              .meta({ description: 'Returns the sub-type schema for a specified inventory type.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetInventorySchemaResultSchema),
  postXAmzTargetAmazonSSMGetMaintenanceWindow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindow',
      description: 'Retrieves a maintenance window.',
      successDescription: 'Success',
    })
    .input(GetMaintenanceWindowRequestSchema)
    .output(GetMaintenanceWindowResultSchema),
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution',
      description: 'Retrieves details about a specific a maintenance window execution.',
      successDescription: 'Success',
    })
    .input(GetMaintenanceWindowExecutionRequestSchema)
    .output(GetMaintenanceWindowExecutionResultSchema),
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
      description:
        'Retrieves the details about a specific task run as part of a maintenance window execution.',
      successDescription: 'Success',
    })
    .input(GetMaintenanceWindowExecutionTaskRequestSchema)
    .output(GetMaintenanceWindowExecutionTaskResultSchema),
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
      description: 'Retrieves information about a specific task running on a specific target.',
      successDescription: 'Success',
    })
    .input(GetMaintenanceWindowExecutionTaskInvocationRequestSchema)
    .output(GetMaintenanceWindowExecutionTaskInvocationResultSchema),
  postXAmzTargetAmazonSSMGetMaintenanceWindowTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask',
      description:
        "<p>Retrieves the details of a maintenance window task.</p> <note> <p>For maintenance window tasks without a specified target, you can't supply values for <code>--max-errors</code> and <code>--max-concurrency</code>. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. These values don't affect the running of your task and can be ignored.</p> </note> <p>To retrieve a list of tasks in a maintenance window, instead use the <a>DescribeMaintenanceWindowTasks</a> command.</p>",
      successDescription: 'Success',
    })
    .input(GetMaintenanceWindowTaskRequestSchema)
    .output(GetMaintenanceWindowTaskResultSchema),
  postXAmzTargetAmazonSSMGetOpsItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetOpsItem',
      description:
        '<p>Get information about an OpsItem by using the ID. You must have permission in Identity and Access Management (IAM) to view information about an OpsItem. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(GetOpsItemRequestSchema)
    .output(GetOpsItemResponseSchema),
  postXAmzTargetAmazonSSMGetOpsMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetOpsMetadata',
      description: 'View operational metadata related to an application in Application Manager.',
      successDescription: 'Success',
    })
    .input(GetOpsMetadataRequestSchema)
    .output(GetOpsMetadataResultSchema),
  postXAmzTargetAmazonSSMGetOpsSummary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetOpsSummary',
      description:
        'View a summary of operations metadata (OpsData) based on specified filters and aggregators. OpsData can include information about Amazon Web Services Systems Manager OpsCenter operational workitems (OpsItems) as well as information about any Amazon Web Services resource or service configured to report OpsData to Amazon Web Services Systems Manager Explorer. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SyncName: z
          .intersection(
            ResourceDataSyncNameSchema,
            z.any().meta({ description: 'Specify the name of a resource data sync to get.' }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            OpsFilterListSchema,
            z
              .any()
              .meta({ description: 'Optional filters used to scope down the returned OpsData. ' }),
          )
          .exactOptional(),
        Aggregators: z
          .intersection(
            OpsAggregatorListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional aggregators that return counts of OpsData based on one or more expressions.',
              }),
          )
          .exactOptional(),
        ResultAttributes: z
          .intersection(
            OpsResultAttributeListSchema,
            z.any().meta({ description: 'The OpsData data type to return.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetOpsSummaryResultSchema),
  postXAmzTargetAmazonSSMGetParameter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetParameter',
      description:
        '<p>Get information about a single parameter by specifying the parameter name.</p> <note> <p>To get information about more than one parameter at a time, use the <a>GetParameters</a> operation.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetParameterRequestSchema)
    .output(GetParameterResultSchema),
  postXAmzTargetAmazonSSMGetParameterHistory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetParameterHistory',
      description:
        '<p>Retrieves the history of all changes to a parameter.</p> <important> <p>If you change the KMS key alias for the KMS key used to encrypt a parameter, then you must also update the key alias the parameter uses to reference KMS. Otherwise, <code>GetParameterHistory</code> retrieves whatever the original key alias was referencing.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Name: z.intersection(
          PSParameterNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the parameter for which you want to review history.',
            }),
        ),
        WithDecryption: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetParameterHistoryResultSchema),
  postXAmzTargetAmazonSSMGetParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetParameters',
      description:
        '<p>Get information about one or more parameters by specifying multiple parameter names.</p> <note> <p>To get information about a single parameter, you can use the <a>GetParameter</a> operation instead.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetParametersRequestSchema)
    .output(GetParametersResultSchema),
  postXAmzTargetAmazonSSMGetParametersByPath: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetParametersByPath',
      description:
        '<p>Retrieve information about one or more parameters in a specific hierarchy. </p> <p>Request results are returned on a best-effort basis. If you specify <code>MaxResults</code> in the request, the response includes information up to the limit specified. The number of items returned, however, can be between zero and the value of <code>MaxResults</code>. If the service reaches an internal limit while processing the results, it stops the operation and returns the matching values up to that point and a <code>NextToken</code>. You can specify the <code>NextToken</code> in a subsequent call to get the next set of results.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Path: z.intersection(
          PSParameterNameSchema,
          z
            .any()
            .meta({
              description:
                "The hierarchy for the parameter. Hierarchies start with a forward slash (/). The hierarchy is the parameter name except the last part of the parameter. For the API call to succeed, the last part of the parameter name can't be in the path. A parameter name hierarchy can have a maximum of 15 levels. Here is an example of a hierarchy: <code>/Finance/Prod/IAD/WinServ2016/license33 </code> ",
            }),
        ),
        Recursive: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Retrieve all parameters within a hierarchy.</p> <important> <p>If a user has access to a path, then the user can access all levels of that path. For example, if a user has permission to access path <code>/a</code>, then the user can also access <code>/a/b</code>. Even if a user has explicitly been denied access in IAM for parameter <code>/a/b</code>, they can still call the GetParametersByPath API operation recursively for <code>/a</code> and view <code>/a/b</code>.</p> </important>',
              }),
          )
          .exactOptional(),
        ParameterFilters: z
          .intersection(
            ParameterStringFilterListSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Filters to limit the request results.</p> <note> <p>The following <code>Key</code> values are supported for <code>GetParametersByPath</code>: <code>Type</code>, <code>KeyId</code>, and <code>Label</code>.</p> <p>The following <code>Key</code> values aren't supported for <code>GetParametersByPath</code>: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> </note>",
              }),
          )
          .exactOptional(),
        WithDecryption: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Retrieve all parameters in a hierarchy with their value decrypted.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetParametersByPathResultSchema),
  postXAmzTargetAmazonSSMGetPatchBaseline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetPatchBaseline',
      description: 'Retrieves information about a patch baseline.',
      successDescription: 'Success',
    })
    .input(GetPatchBaselineRequestSchema)
    .output(GetPatchBaselineResultSchema),
  postXAmzTargetAmazonSSMGetPatchBaselineForPatchGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup',
      description:
        'Retrieves the patch baseline that should be used for the specified patch group.',
      successDescription: 'Success',
    })
    .input(GetPatchBaselineForPatchGroupRequestSchema)
    .output(GetPatchBaselineForPatchGroupResultSchema),
  postXAmzTargetAmazonSSMGetResourcePolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetResourcePolicies',
      description: 'Returns an array of the <code>Policy</code> object.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z.intersection(
          ResourceArnStringSchema,
          z
            .any()
            .meta({
              description:
                'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
            }),
        ),
      }),
    )
    .output(GetResourcePoliciesResponseSchema),
  postXAmzTargetAmazonSSMGetServiceSetting: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.GetServiceSetting',
      description:
        "<p> <code>ServiceSetting</code> is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of <code>false</code>. This means the user can't use this feature unless they change the setting to <code>true</code> and intentionally opt in for a paid feature.</p> <p>Services map a <code>SettingId</code> object to a setting value. Amazon Web Services services teams define the default value for a <code>SettingId</code>. You can't create a new <code>SettingId</code>, but you can overwrite the default value if you have the <code>ssm:UpdateServiceSetting</code> permission for the setting. Use the <a>UpdateServiceSetting</a> API operation to change the default setting. Or use the <a>ResetServiceSetting</a> to change the value back to the original value defined by the Amazon Web Services service team.</p> <p>Query the current service setting for the Amazon Web Services account. </p>",
      successDescription: 'Success',
    })
    .input(GetServiceSettingRequestSchema)
    .output(GetServiceSettingResultSchema),
  postXAmzTargetAmazonSSMLabelParameterVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.LabelParameterVersion',
      description:
        "<p>A parameter label is a user-defined alias to help you manage different versions of a parameter. When you modify a parameter, Amazon Web Services Systems Manager automatically saves a new version and increments the version number by one. A label can help you remember the purpose of a parameter when there are multiple versions. </p> <p>Parameter labels have the following requirements and restrictions.</p> <ul> <li> <p>A version of a parameter can have a maximum of 10 labels.</p> </li> <li> <p>You can't attach the same label to different versions of the same parameter. For example, if version 1 has the label Production, then you can't attach Production to version 2.</p> </li> <li> <p>You can move a label from one version of a parameter to another.</p> </li> <li> <p>You can't create a label when you create a new parameter. You must attach a label to a specific version of a parameter.</p> </li> <li> <p>If you no longer want to use a parameter label, then you can either delete it or move it to a different version of a parameter.</p> </li> <li> <p>A label can have a maximum of 100 characters.</p> </li> <li> <p>Labels can contain letters (case sensitive), numbers, periods (.), hyphens (-), or underscores (_).</p> </li> <li> <p>Labels can't begin with a number, \"<code>aws</code>\" or \"<code>ssm</code>\" (not case sensitive). If a label fails to meet these requirements, then the label isn't associated with a parameter and the system displays it in the list of InvalidLabels.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(LabelParameterVersionRequestSchema)
    .output(LabelParameterVersionResultSchema),
  postXAmzTargetAmazonSSMListAssociationVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListAssociationVersions',
      description: 'Retrieves all versions of an association for a specific association ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AssociationId: z.intersection(
          AssociationIdSchema,
          z
            .any()
            .meta({ description: 'The association ID for which you want to view all versions.' }),
        ),
      }),
    )
    .output(ListAssociationVersionsResultSchema),
  postXAmzTargetAmazonSSMListAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListAssociations',
      description:
        'Returns all State Manager associations in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results to a specific State Manager association document or managed node by specifying a filter. State Manager is a capability of Amazon Web Services Systems Manager.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AssociationFilterList: z
          .intersection(
            AssociationFilterListSchema,
            z
              .any()
              .meta({
                description:
                  "<p>One or more filters. Use a filter to return a more specific list of results.</p> <note> <p>Filtering associations using the <code>InstanceID</code> attribute only returns legacy associations created using the <code>InstanceID</code> attribute. Associations targeting the managed node that are part of the Target Attributes <code>ResourceGroup</code> or <code>Tags</code> aren't returned.</p> </note>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssociationsResultSchema),
  postXAmzTargetAmazonSSMListCommandInvocations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListCommandInvocations',
      description:
        'An invocation is copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs <code>SendCommand</code> against three managed nodes, then a command invocation is created for each requested managed node ID. <code>ListCommandInvocations</code> provide status about command execution.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CommandId: z
          .intersection(
            CommandIdSchema,
            z.any().meta({ description: '(Optional) The invocations for a specific command ID.' }),
          )
          .exactOptional(),
        InstanceId: z
          .intersection(
            InstanceIdSchema,
            z
              .any()
              .meta({
                description:
                  '(Optional) The command execution details for a specific managed node ID.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            CommandFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '(Optional) One or more filters. Use a filter to return a more specific list of results.',
              }),
          )
          .exactOptional(),
        Details: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '(Optional) If set this returns the response of the command executions and any command output. The default value is <code>false</code>. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCommandInvocationsResultSchema),
  postXAmzTargetAmazonSSMListCommands: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListCommands',
      description: 'Lists the commands requested by users of the Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CommandId: z
          .intersection(
            CommandIdSchema,
            z
              .any()
              .meta({ description: '(Optional) If provided, lists only the specified command.' }),
          )
          .exactOptional(),
        InstanceId: z
          .intersection(
            InstanceIdSchema,
            z
              .any()
              .meta({
                description:
                  "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            CommandFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCommandsResultSchema),
  postXAmzTargetAmazonSSMListComplianceItems: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListComplianceItems',
      description:
        'For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ComplianceStringFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more compliance filters. Use a filter to return a more specific list of results.',
              }),
          )
          .exactOptional(),
        ResourceIds: z
          .intersection(
            ComplianceResourceIdListSchema,
            z
              .any()
              .meta({
                description:
                  'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
              }),
          )
          .exactOptional(),
        ResourceTypes: z
          .intersection(
            ComplianceResourceTypeListSchema,
            z
              .any()
              .meta({
                description:
                  'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListComplianceItemsResultSchema),
  postXAmzTargetAmazonSSMListComplianceSummaries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListComplianceSummaries',
      description:
        'Returns a summary count of compliant and non-compliant resources for a compliance type. For example, this call can return State Manager associations, patches, or custom compliance types according to the filter criteria that you specify.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ComplianceStringFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListComplianceSummariesResultSchema),
  postXAmzTargetAmazonSSMListDocumentMetadataHistory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
      description:
        'Information about approval reviews for a version of a change template in Change Manager.',
      successDescription: 'Success',
    })
    .input(ListDocumentMetadataHistoryRequestSchema)
    .output(ListDocumentMetadataHistoryResponseSchema),
  postXAmzTargetAmazonSSMListDocumentVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListDocumentVersions',
      description: 'List all versions for a document.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Name: z.intersection(
          DocumentARNSchema,
          z
            .any()
            .meta({
              description:
                'The name of the document. You can specify an Amazon Resource Name (ARN).',
            }),
        ),
      }),
    )
    .output(ListDocumentVersionsResultSchema),
  postXAmzTargetAmazonSSMListDocuments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListDocuments',
      description:
        'Returns all Systems Manager (SSM) documents in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results of this request by using a filter.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DocumentFilterList: z
          .intersection(
            DocumentFilterListSchema,
            z
              .any()
              .meta({
                description: 'This data type is deprecated. Instead, use <code>Filters</code>.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            DocumentKeyValuesFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more <code>DocumentKeyValuesFilter</code> objects. Use a filter to return a more specific list of results. For keys, you can specify one or more key-value pair tags that have been applied to a document. Other valid keys include <code>Owner</code>, <code>Name</code>, <code>PlatformTypes</code>, <code>DocumentType</code>, and <code>TargetType</code>. For example, to return documents you own use <code>Key=Owner,Values=Self</code>. To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <note> <p>This API operation only supports filtering documents by using a single tag key and one or more tag values. For example: <code>Key=tag:tagName,Values=valueName1,valueName2</code> </p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDocumentsResultSchema),
  postXAmzTargetAmazonSSMListInventoryEntries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListInventoryEntries',
      description: 'A list of inventory items returned by the request.',
      successDescription: 'Success',
    })
    .input(ListInventoryEntriesRequestSchema)
    .output(ListInventoryEntriesResultSchema),
  postXAmzTargetAmazonSSMListOpsItemEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListOpsItemEvents',
      description:
        'Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            OpsItemEventFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOpsItemEventsResponseSchema),
  postXAmzTargetAmazonSSMListOpsItemRelatedItems: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems',
      description:
        'Lists all related-item resources associated with a Systems Manager OpsCenter OpsItem. OpsCenter is a capability of Amazon Web Services Systems Manager.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OpsItemId: z
          .intersection(
            OpsItemIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the OpsItem for which you want to list all related-item resources.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            OpsItemRelatedItemsFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOpsItemRelatedItemsResponseSchema),
  postXAmzTargetAmazonSSMListOpsMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListOpsMetadata',
      description:
        'Amazon Web Services Systems Manager calls this API operation when displaying all Application Manager OpsMetadata objects or blobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            OpsMetadataFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more filters to limit the number of OpsMetadata objects returned by the call.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOpsMetadataResultSchema),
  postXAmzTargetAmazonSSMListResourceComplianceSummaries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries',
      description:
        'Returns a resource-level summary count. The summary includes information about compliant and non-compliant statuses and detailed compliance-item severity counts, according to the filter criteria you specify.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ComplianceStringFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more filters. Use a filter to return a more specific list of results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResourceComplianceSummariesResultSchema),
  postXAmzTargetAmazonSSMListResourceDataSync: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListResourceDataSync',
      description:
        '<p>Lists your resource data sync configurations. Includes information about the last time a sync attempted to start, the last sync status, and the last time a sync successfully completed.</p> <p>The number of sync configurations might be too large to return using a single call to <code>ListResourceDataSync</code>. You can limit the number of sync configurations returned by using the <code>MaxResults</code> parameter. To determine whether there are more sync configurations to list, check the value of <code>NextToken</code> in the output. If there are more sync configurations to list, you can request them by specifying the <code>NextToken</code> returned in the call to the parameter of a subsequent call. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SyncType: z
          .intersection(
            ResourceDataSyncTypeSchema,
            z
              .any()
              .meta({
                description:
                  'View a list of resource data syncs according to the sync type. Specify <code>SyncToDestination</code> to view resource data syncs that synchronize data to an Amazon S3 bucket. Specify <code>SyncFromSource</code> to view resource data syncs from Organizations or from multiple Amazon Web Services Regions.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResourceDataSyncResultSchema),
  postXAmzTargetAmazonSSMListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ListTagsForResource',
      description:
        '<p>Returns a list of the tags assigned to the specified resource.</p> <p>For information about the ID format for each supported resource type, see <a>AddTagsToResource</a>.</p>',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResultSchema),
  postXAmzTargetAmazonSSMModifyDocumentPermission: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
      description:
        'Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify <i>All</i> as the account ID.',
      successDescription: 'Success',
    })
    .input(ModifyDocumentPermissionRequestSchema)
    .output(ModifyDocumentPermissionResponseSchema),
  postXAmzTargetAmazonSSMPutComplianceItems: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.PutComplianceItems',
      description:
        "<p>Registers a compliance type and other compliance details on a designated resource. This operation lets you register custom compliance details with a resource. This call overwrites existing compliance information on the resource, so you must provide a full list of compliance items each time that you send the request.</p> <p>ComplianceType can be one of the following:</p> <ul> <li> <p>ExecutionId: The execution ID when the patch, association, or custom compliance item was applied.</p> </li> <li> <p>ExecutionType: Specify patch, association, or Custom:<code>string</code>.</p> </li> <li> <p>ExecutionTime. The time the patch, association, or custom compliance item was applied to the managed node.</p> </li> <li> <p>Id: The patch, association, or custom compliance ID.</p> </li> <li> <p>Title: A title.</p> </li> <li> <p>Status: The status of the compliance item. For example, <code>approved</code> for patches, or <code>Failed</code> for associations.</p> </li> <li> <p>Severity: A patch severity. For example, <code>Critical</code>.</p> </li> <li> <p>DocumentName: An SSM document name. For example, <code>AWS-RunPatchBaseline</code>.</p> </li> <li> <p>DocumentVersion: An SSM document version number. For example, 4.</p> </li> <li> <p>Classification: A patch classification. For example, <code>security updates</code>.</p> </li> <li> <p>PatchBaselineId: A patch baseline ID.</p> </li> <li> <p>PatchSeverity: A patch severity. For example, <code>Critical</code>.</p> </li> <li> <p>PatchState: A patch state. For example, <code>InstancesWithFailedPatches</code>.</p> </li> <li> <p>PatchGroup: The name of a patch group.</p> </li> <li> <p>InstalledTime: The time the association, patch, or custom compliance item was applied to the resource. Specify the time by using the following format: yyyy-MM-dd'T'HH:mm:ss'Z'</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(PutComplianceItemsRequestSchema)
    .output(PutComplianceItemsResultSchema),
  postXAmzTargetAmazonSSMPutInventory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.PutInventory',
      description:
        "Bulk update custom inventory items on one or more managed nodes. The request adds an inventory item, if it doesn't already exist, or updates an inventory item, if it does exist.",
      successDescription: 'Success',
    })
    .input(PutInventoryRequestSchema)
    .output(PutInventoryResultSchema),
  postXAmzTargetAmazonSSMPutParameter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.PutParameter',
      description: 'Add a parameter to the system.',
      successDescription: 'Success',
    })
    .input(PutParameterRequestSchema)
    .output(PutParameterResultSchema),
  postXAmzTargetAmazonSSMPutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.PutResourcePolicy',
      description:
        'Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
      successDescription: 'Success',
    })
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema),
  postXAmzTargetAmazonSSMRegisterDefaultPatchBaseline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline',
      description:
        '<p>Defines the default patch baseline for the relevant operating system.</p> <p>To reset the Amazon Web Services-predefined patch baseline as the default, specify the full patch baseline Amazon Resource Name (ARN) as the baseline ID value. For example, for CentOS, specify <code>arn:aws:ssm:us-east-2:733109147000:patchbaseline/pb-0574b43a65ea646ed</code> instead of <code>pb-0574b43a65ea646ed</code>.</p>',
      successDescription: 'Success',
    })
    .input(RegisterDefaultPatchBaselineRequestSchema)
    .output(RegisterDefaultPatchBaselineResultSchema),
  postXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup',
      description: 'Registers a patch baseline for a patch group.',
      successDescription: 'Success',
    })
    .input(RegisterPatchBaselineForPatchGroupRequestSchema)
    .output(RegisterPatchBaselineForPatchGroupResultSchema),
  postXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow',
      description: 'Registers a target with a maintenance window.',
      successDescription: 'Success',
    })
    .input(RegisterTargetWithMaintenanceWindowRequestSchema)
    .output(RegisterTargetWithMaintenanceWindowResultSchema),
  postXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
      description: 'Adds a new task to a maintenance window.',
      successDescription: 'Success',
    })
    .input(RegisterTaskWithMaintenanceWindowRequestSchema)
    .output(RegisterTaskWithMaintenanceWindowResultSchema),
  postXAmzTargetAmazonSSMRemoveTagsFromResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.RemoveTagsFromResource',
      description: 'Removes tag keys from the specified resource.',
      successDescription: 'Success',
    })
    .input(RemoveTagsFromResourceRequestSchema)
    .output(RemoveTagsFromResourceResultSchema),
  postXAmzTargetAmazonSSMResetServiceSetting: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ResetServiceSetting',
      description:
        '<p> <code>ServiceSetting</code> is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can\'t use this feature unless they change the setting to "true" and intentionally opt in for a paid feature.</p> <p>Services map a <code>SettingId</code> object to a setting value. Amazon Web Services services teams define the default value for a <code>SettingId</code>. You can\'t create a new <code>SettingId</code>, but you can overwrite the default value if you have the <code>ssm:UpdateServiceSetting</code> permission for the setting. Use the <a>GetServiceSetting</a> API operation to view the current value. Use the <a>UpdateServiceSetting</a> API operation to change the default setting. </p> <p>Reset the service setting for the account to the default value as provisioned by the Amazon Web Services service team. </p>',
      successDescription: 'Success',
    })
    .input(ResetServiceSettingRequestSchema)
    .output(ResetServiceSettingResultSchema),
  postXAmzTargetAmazonSSMResumeSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.ResumeSession',
      description:
        "<p>Reconnects a session to a managed node after it has been disconnected. Connections can be resumed for disconnected sessions, but not terminated sessions.</p> <note> <p>This command is primarily for use by client machines to automatically reconnect during intermittent network issues. It isn't intended for any other use.</p> </note>",
      successDescription: 'Success',
    })
    .input(ResumeSessionRequestSchema)
    .output(ResumeSessionResponseSchema),
  postXAmzTargetAmazonSSMSendAutomationSignal: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.SendAutomationSignal',
      description:
        'Sends a signal to an Automation execution to change the current behavior or status of the execution. ',
      successDescription: 'Success',
    })
    .input(SendAutomationSignalRequestSchema)
    .output(SendAutomationSignalResultSchema),
  postXAmzTargetAmazonSSMSendCommand: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.SendCommand',
      description: 'Runs commands on one or more managed nodes.',
      successDescription: 'Success',
    })
    .input(SendCommandRequestSchema)
    .output(SendCommandResultSchema),
  postXAmzTargetAmazonSSMStartAssociationsOnce: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.StartAssociationsOnce',
      description:
        'Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations.',
      successDescription: 'Success',
    })
    .input(StartAssociationsOnceRequestSchema)
    .output(StartAssociationsOnceResultSchema),
  postXAmzTargetAmazonSSMStartAutomationExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.StartAutomationExecution',
      description: 'Initiates execution of an Automation runbook.',
      successDescription: 'Success',
    })
    .input(StartAutomationExecutionRequestSchema)
    .output(StartAutomationExecutionResultSchema),
  postXAmzTargetAmazonSSMStartChangeRequestExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.StartChangeRequestExecution',
      description:
        'Creates a change request for Change Manager. The Automation runbooks specified in the change request run only after all required approvals for the change request have been received.',
      successDescription: 'Success',
    })
    .input(StartChangeRequestExecutionRequestSchema)
    .output(StartChangeRequestExecutionResultSchema),
  postXAmzTargetAmazonSSMStartSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.StartSession',
      description:
        '<p>Initiates a connection to a target (for example, a managed node) for a Session Manager session. Returns a URL and token that can be used to open a WebSocket connection for sending input and receiving outputs.</p> <note> <p>Amazon Web Services CLI usage: <code>start-session</code> is an interactive command that requires the Session Manager plugin to be installed on the client machine making the call. For information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-install-plugin.html">Install the Session Manager plugin for the Amazon Web Services CLI</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Amazon Web Services Tools for PowerShell usage: Start-SSMSession isn\'t currently supported by Amazon Web Services Tools for PowerShell on Windows local machines.</p> </note>',
      successDescription: 'Success',
    })
    .input(StartSessionRequestSchema)
    .output(StartSessionResponseSchema),
  postXAmzTargetAmazonSSMStopAutomationExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.StopAutomationExecution',
      description: 'Stop an Automation that is currently running.',
      successDescription: 'Success',
    })
    .input(StopAutomationExecutionRequestSchema)
    .output(StopAutomationExecutionResultSchema),
  postXAmzTargetAmazonSSMTerminateSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.TerminateSession',
      description:
        "Permanently ends a session and closes the data connection between the Session Manager client and SSM Agent on the managed node. A terminated session can't be resumed.",
      successDescription: 'Success',
    })
    .input(TerminateSessionRequestSchema)
    .output(TerminateSessionResponseSchema),
  postXAmzTargetAmazonSSMUnlabelParameterVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UnlabelParameterVersion',
      description: 'Remove a label or labels from a parameter.',
      successDescription: 'Success',
    })
    .input(UnlabelParameterVersionRequestSchema)
    .output(UnlabelParameterVersionResultSchema),
  postXAmzTargetAmazonSSMUpdateAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateAssociation',
      description:
        "<p>Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call <code>UpdateAssociation</code>, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the <code>Name</code> parameter. Before calling this API action, we recommend that you call the <a>DescribeAssociation</a> API operation and make a note of all optional parameters required for your <code>UpdateAssociation</code> call.</p> <p>In order to call this API operation, a user, group, or role must be granted permission to call the <a>DescribeAssociation</a> API operation. If you don't have permission to call <code>DescribeAssociation</code>, then you receive the following error: <code>An error occurred (AccessDeniedException) when calling the UpdateAssociation operation: User: &lt;user_arn&gt; isn't authorized to perform: ssm:DescribeAssociation on resource: &lt;resource_arn&gt;</code> </p> <important> <p>When you update an association, the association immediately runs against the specified targets. You can add the <code>ApplyOnlyAtCronInterval</code> parameter to run the association during the next schedule run.</p> </important>",
      successDescription: 'Success',
    })
    .input(UpdateAssociationRequestSchema)
    .output(UpdateAssociationResultSchema),
  postXAmzTargetAmazonSSMUpdateAssociationStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateAssociationStatus',
      description:
        '<p>Updates the status of the Amazon Web Services Systems Manager document (SSM document) associated with the specified managed node.</p> <p> <code>UpdateAssociationStatus</code> is primarily used by the Amazon Web Services Systems Manager Agent (SSM Agent) to report status updates about your associations and is only used for associations created with the <code>InstanceId</code> legacy parameter.</p>',
      successDescription: 'Success',
    })
    .input(UpdateAssociationStatusRequestSchema)
    .output(UpdateAssociationStatusResultSchema),
  postXAmzTargetAmazonSSMUpdateDocument: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateDocument',
      description: 'Updates one or more values for an SSM document.',
      successDescription: 'Success',
    })
    .input(UpdateDocumentRequestSchema)
    .output(UpdateDocumentResultSchema),
  postXAmzTargetAmazonSSMUpdateDocumentDefaultVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion',
      description:
        '<p>Set the default version of a document. </p> <note> <p>If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateDocumentDefaultVersionRequestSchema)
    .output(UpdateDocumentDefaultVersionResultSchema),
  postXAmzTargetAmazonSSMUpdateDocumentMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata',
      description:
        'Updates information related to approval reviews for a specific version of a change template in Change Manager.',
      successDescription: 'Success',
    })
    .input(UpdateDocumentMetadataRequestSchema)
    .output(UpdateDocumentMetadataResponseSchema),
  postXAmzTargetAmazonSSMUpdateMaintenanceWindow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow',
      description:
        '<p>Updates an existing maintenance window. Only specified parameters are modified.</p> <note> <p>The value you specify for <code>Duration</code> determines the specific end time for the maintenance window based on the time it begins. No maintenance window tasks are permitted to start after the resulting endtime minus the number of hours you specify for <code>Cutoff</code>. For example, if the maintenance window starts at 3 PM, the duration is three hours, and the value you specify for <code>Cutoff</code> is one hour, no maintenance window tasks can start after 5 PM.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateMaintenanceWindowRequestSchema)
    .output(UpdateMaintenanceWindowResultSchema),
  postXAmzTargetAmazonSSMUpdateMaintenanceWindowTarget: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget',
      description:
        "<p>Modifies the target of an existing maintenance window. You can change the following:</p> <ul> <li> <p>Name</p> </li> <li> <p>Description</p> </li> <li> <p>Owner</p> </li> <li> <p>IDs for an ID target</p> </li> <li> <p>Tags for a Tag target</p> </li> <li> <p>From any supported tag type to another. The three supported tag types are ID target, Tag target, and resource group. For more information, see <a>Target</a>.</p> </li> </ul> <note> <p>If a parameter is null, then the corresponding field isn't modified.</p> </note>",
      successDescription: 'Success',
    })
    .input(UpdateMaintenanceWindowTargetRequestSchema)
    .output(UpdateMaintenanceWindowTargetResultSchema),
  postXAmzTargetAmazonSSMUpdateMaintenanceWindowTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask',
      description:
        "<p>Modifies a task assigned to a maintenance window. You can't change the task type, but you can change the following values:</p> <ul> <li> <p> <code>TaskARN</code>. For example, you can change a <code>RUN_COMMAND</code> task from <code>AWS-RunPowerShellScript</code> to <code>AWS-RunShellScript</code>.</p> </li> <li> <p> <code>ServiceRoleArn</code> </p> </li> <li> <p> <code>TaskInvocationParameters</code> </p> </li> <li> <p> <code>Priority</code> </p> </li> <li> <p> <code>MaxConcurrency</code> </p> </li> <li> <p> <code>MaxErrors</code> </p> </li> </ul> <note> <p>One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don't specify targets, see <a href=\"https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html\">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>If the value for a parameter in <code>UpdateMaintenanceWindowTask</code> is null, then the corresponding field isn't modified. If you set <code>Replace</code> to true, then all fields required by the <a>RegisterTaskWithMaintenanceWindow</a> operation are required for this request. Optional fields that aren't specified are set to null.</p> <important> <p>When you update a maintenance window task that has options specified in <code>TaskInvocationParameters</code>, you must provide again all the <code>TaskInvocationParameters</code> values that you want to retain. The values you don't specify again are removed. For example, suppose that when you registered a Run Command task, you specified <code>TaskInvocationParameters</code> values for <code>Comment</code>, <code>NotificationConfig</code>, and <code>OutputS3BucketName</code>. If you update the maintenance window task and specify only a different <code>OutputS3BucketName</code> value, the values for <code>Comment</code> and <code>NotificationConfig</code> are removed.</p> </important>",
      successDescription: 'Success',
    })
    .input(UpdateMaintenanceWindowTaskRequestSchema)
    .output(UpdateMaintenanceWindowTaskResultSchema),
  postXAmzTargetAmazonSSMUpdateManagedInstanceRole: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole',
      description:
        'Changes the Identity and Access Management (IAM) role that is assigned to the on-premises server, edge device, or virtual machines (VM). IAM roles are first assigned to these hybrid nodes during the activation process. For more information, see <a>CreateActivation</a>.',
      successDescription: 'Success',
    })
    .input(UpdateManagedInstanceRoleRequestSchema)
    .output(UpdateManagedInstanceRoleResultSchema),
  postXAmzTargetAmazonSSMUpdateOpsItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateOpsItem',
      description:
        '<p>Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(UpdateOpsItemRequestSchema)
    .output(UpdateOpsItemResponseSchema),
  postXAmzTargetAmazonSSMUpdateOpsMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateOpsMetadata',
      description:
        'Amazon Web Services Systems Manager calls this API operation when you edit OpsMetadata in Application Manager.',
      successDescription: 'Success',
    })
    .input(UpdateOpsMetadataRequestSchema)
    .output(UpdateOpsMetadataResultSchema),
  postXAmzTargetAmazonSSMUpdatePatchBaseline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdatePatchBaseline',
      description:
        '<p>Modifies an existing patch baseline. Fields not specified in the request are left unchanged.</p> <note> <p>For information about valid key-value pairs in <code>PatchFilters</code> for each supported operating system type, see <a>PatchFilter</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdatePatchBaselineRequestSchema)
    .output(UpdatePatchBaselineResultSchema),
  postXAmzTargetAmazonSSMUpdateResourceDataSync: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateResourceDataSync',
      description:
        "<p>Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the <code>Include only the current account</code> option, you can't edit that sync later and choose the <code>Include all accounts from my Organizations configuration</code> option. Instead, you must delete the first resource data sync, and create a new one.</p> <note> <p>This API operation only supports a resource data sync that was created with a SyncFromSource <code>SyncType</code>.</p> </note>",
      successDescription: 'Success',
    })
    .input(UpdateResourceDataSyncRequestSchema)
    .output(UpdateResourceDataSyncResultSchema),
  postXAmzTargetAmazonSSMUpdateServiceSetting: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonSSM.UpdateServiceSetting',
      description:
        '<p> <code>ServiceSetting</code> is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can\'t use this feature unless they change the setting to "true" and intentionally opt in for a paid feature.</p> <p>Services map a <code>SettingId</code> object to a setting value. Amazon Web Services services teams define the default value for a <code>SettingId</code>. You can\'t create a new <code>SettingId</code>, but you can overwrite the default value if you have the <code>ssm:UpdateServiceSetting</code> permission for the setting. Use the <a>GetServiceSetting</a> API operation to view the current value. Or, use the <a>ResetServiceSetting</a> to change the value back to the original value defined by the Amazon Web Services service team.</p> <p>Update the service setting for the account. </p>',
      successDescription: 'Success',
    })
    .input(UpdateServiceSettingRequestSchema)
    .output(UpdateServiceSettingResultSchema),
}
