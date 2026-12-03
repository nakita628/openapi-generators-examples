import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceptEnvironmentAccountConnectionInputSchema,
  AcceptEnvironmentAccountConnectionOutputSchema,
  ArnSchema,
  CancelComponentDeploymentInputSchema,
  CancelComponentDeploymentOutputSchema,
  CancelEnvironmentDeploymentInputSchema,
  CancelEnvironmentDeploymentOutputSchema,
  CancelServiceInstanceDeploymentInputSchema,
  CancelServiceInstanceDeploymentOutputSchema,
  CancelServicePipelineDeploymentInputSchema,
  CancelServicePipelineDeploymentOutputSchema,
  CreateComponentInputSchema,
  CreateComponentOutputSchema,
  CreateEnvironmentAccountConnectionInputSchema,
  CreateEnvironmentAccountConnectionOutputSchema,
  CreateEnvironmentInputSchema,
  CreateEnvironmentOutputSchema,
  CreateEnvironmentTemplateInputSchema,
  CreateEnvironmentTemplateOutputSchema,
  CreateEnvironmentTemplateVersionInputSchema,
  CreateEnvironmentTemplateVersionOutputSchema,
  CreateRepositoryInputSchema,
  CreateRepositoryOutputSchema,
  CreateServiceInputSchema,
  CreateServiceInstanceInputSchema,
  CreateServiceInstanceOutputSchema,
  CreateServiceOutputSchema,
  CreateServiceSyncConfigInputSchema,
  CreateServiceSyncConfigOutputSchema,
  CreateServiceTemplateInputSchema,
  CreateServiceTemplateOutputSchema,
  CreateServiceTemplateVersionInputSchema,
  CreateServiceTemplateVersionOutputSchema,
  CreateTemplateSyncConfigInputSchema,
  CreateTemplateSyncConfigOutputSchema,
  DeleteComponentInputSchema,
  DeleteComponentOutputSchema,
  DeleteEnvironmentAccountConnectionInputSchema,
  DeleteEnvironmentAccountConnectionOutputSchema,
  DeleteEnvironmentInputSchema,
  DeleteEnvironmentOutputSchema,
  DeleteEnvironmentTemplateInputSchema,
  DeleteEnvironmentTemplateOutputSchema,
  DeleteEnvironmentTemplateVersionInputSchema,
  DeleteEnvironmentTemplateVersionOutputSchema,
  DeleteRepositoryInputSchema,
  DeleteRepositoryOutputSchema,
  DeleteServiceInputSchema,
  DeleteServiceOutputSchema,
  DeleteServiceSyncConfigInputSchema,
  DeleteServiceSyncConfigOutputSchema,
  DeleteServiceTemplateInputSchema,
  DeleteServiceTemplateOutputSchema,
  DeleteServiceTemplateVersionInputSchema,
  DeleteServiceTemplateVersionOutputSchema,
  DeleteTemplateSyncConfigInputSchema,
  DeleteTemplateSyncConfigOutputSchema,
  EnvironmentAccountConnectionRequesterAccountTypeSchema,
  EnvironmentAccountConnectionStatusListSchema,
  EnvironmentTemplateFilterListSchema,
  GetAccountSettingsInputSchema,
  GetAccountSettingsOutputSchema,
  GetComponentInputSchema,
  GetComponentOutputSchema,
  GetEnvironmentAccountConnectionInputSchema,
  GetEnvironmentAccountConnectionOutputSchema,
  GetEnvironmentInputSchema,
  GetEnvironmentOutputSchema,
  GetEnvironmentTemplateInputSchema,
  GetEnvironmentTemplateOutputSchema,
  GetEnvironmentTemplateVersionInputSchema,
  GetEnvironmentTemplateVersionOutputSchema,
  GetRepositoryInputSchema,
  GetRepositoryOutputSchema,
  GetRepositorySyncStatusInputSchema,
  GetRepositorySyncStatusOutputSchema,
  GetResourcesSummaryInputSchema,
  GetResourcesSummaryOutputSchema,
  GetServiceInputSchema,
  GetServiceInstanceInputSchema,
  GetServiceInstanceOutputSchema,
  GetServiceInstanceSyncStatusInputSchema,
  GetServiceInstanceSyncStatusOutputSchema,
  GetServiceOutputSchema,
  GetServiceSyncBlockerSummaryInputSchema,
  GetServiceSyncBlockerSummaryOutputSchema,
  GetServiceSyncConfigInputSchema,
  GetServiceSyncConfigOutputSchema,
  GetServiceTemplateInputSchema,
  GetServiceTemplateOutputSchema,
  GetServiceTemplateVersionInputSchema,
  GetServiceTemplateVersionOutputSchema,
  GetTemplateSyncConfigInputSchema,
  GetTemplateSyncConfigOutputSchema,
  GetTemplateSyncStatusInputSchema,
  GetTemplateSyncStatusOutputSchema,
  ListComponentOutputsOutputSchema,
  ListComponentProvisionedResourcesOutputSchema,
  ListComponentsOutputSchema,
  ListEnvironmentAccountConnectionsOutputSchema,
  ListEnvironmentOutputsOutputSchema,
  ListEnvironmentProvisionedResourcesOutputSchema,
  ListEnvironmentTemplateVersionsOutputSchema,
  ListEnvironmentTemplatesOutputSchema,
  ListEnvironmentsOutputSchema,
  ListRepositoriesOutputSchema,
  ListRepositorySyncDefinitionsOutputSchema,
  ListServiceInstanceOutputsOutputSchema,
  ListServiceInstanceProvisionedResourcesOutputSchema,
  ListServiceInstancesFilterListSchema,
  ListServiceInstancesOutputSchema,
  ListServiceInstancesSortBySchema,
  ListServicePipelineOutputsOutputSchema,
  ListServicePipelineProvisionedResourcesOutputSchema,
  ListServiceTemplateVersionsOutputSchema,
  ListServiceTemplatesOutputSchema,
  ListServicesOutputSchema,
  ListTagsForResourceOutputSchema,
  NotifyResourceDeploymentStatusChangeInputSchema,
  NotifyResourceDeploymentStatusChangeOutputSchema,
  RejectEnvironmentAccountConnectionInputSchema,
  RejectEnvironmentAccountConnectionOutputSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNameSchema,
  SortOrderSchema,
  SyncTypeSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  TemplateVersionPartSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
  UpdateAccountSettingsInputSchema,
  UpdateAccountSettingsOutputSchema,
  UpdateComponentInputSchema,
  UpdateComponentOutputSchema,
  UpdateEnvironmentAccountConnectionInputSchema,
  UpdateEnvironmentAccountConnectionOutputSchema,
  UpdateEnvironmentInputSchema,
  UpdateEnvironmentOutputSchema,
  UpdateEnvironmentTemplateInputSchema,
  UpdateEnvironmentTemplateOutputSchema,
  UpdateEnvironmentTemplateVersionInputSchema,
  UpdateEnvironmentTemplateVersionOutputSchema,
  UpdateServiceInputSchema,
  UpdateServiceInstanceInputSchema,
  UpdateServiceInstanceOutputSchema,
  UpdateServiceOutputSchema,
  UpdateServicePipelineInputSchema,
  UpdateServicePipelineOutputSchema,
  UpdateServiceSyncBlockerInputSchema,
  UpdateServiceSyncBlockerOutputSchema,
  UpdateServiceSyncConfigInputSchema,
  UpdateServiceSyncConfigOutputSchema,
  UpdateServiceTemplateInputSchema,
  UpdateServiceTemplateOutputSchema,
  UpdateServiceTemplateVersionInputSchema,
  UpdateServiceTemplateVersionOutputSchema,
  UpdateTemplateSyncConfigInputSchema,
  UpdateTemplateSyncConfigOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection',
      description:
        '<p>In a management account, an environment account connection request is accepted. When the environment account connection request is accepted, Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(AcceptEnvironmentAccountConnectionInputSchema)
    .output(AcceptEnvironmentAccountConnectionOutputSchema),
  postXAmzTargetAwsProton20200720CancelComponentDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CancelComponentDeployment',
      description:
        '<p>Attempts to cancel a component deployment (for a component that is in the <code>IN_PROGRESS</code> deployment status).</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CancelComponentDeploymentInputSchema)
    .output(CancelComponentDeploymentOutputSchema),
  postXAmzTargetAwsProton20200720CancelEnvironmentDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment',
      description:
        '<p>Attempts to cancel an environment deployment on an <a>UpdateEnvironment</a> action, if the deployment is <code>IN_PROGRESS</code>. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-update.html">Update an environment</a> in the <i>Proton User guide</i>.</p> <p>The following list includes potential cancellation scenarios.</p> <ul> <li> <p>If the cancellation attempt succeeds, the resulting deployment state is <code>CANCELLED</code>.</p> </li> <li> <p>If the cancellation attempt fails, the resulting deployment state is <code>FAILED</code>.</p> </li> <li> <p>If the current <a>UpdateEnvironment</a> action succeeds before the cancellation attempt starts, the resulting deployment state is <code>SUCCEEDED</code> and the cancellation attempt has no effect.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(CancelEnvironmentDeploymentInputSchema)
    .output(CancelEnvironmentDeploymentOutputSchema),
  postXAmzTargetAwsProton20200720CancelServiceInstanceDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment',
      description:
        '<p>Attempts to cancel a service instance deployment on an <a>UpdateServiceInstance</a> action, if the deployment is <code>IN_PROGRESS</code>. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-svc-instance-update.html">Update a service instance</a> in the <i>Proton User guide</i>.</p> <p>The following list includes potential cancellation scenarios.</p> <ul> <li> <p>If the cancellation attempt succeeds, the resulting deployment state is <code>CANCELLED</code>.</p> </li> <li> <p>If the cancellation attempt fails, the resulting deployment state is <code>FAILED</code>.</p> </li> <li> <p>If the current <a>UpdateServiceInstance</a> action succeeds before the cancellation attempt starts, the resulting deployment state is <code>SUCCEEDED</code> and the cancellation attempt has no effect.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(CancelServiceInstanceDeploymentInputSchema)
    .output(CancelServiceInstanceDeploymentOutputSchema),
  postXAmzTargetAwsProton20200720CancelServicePipelineDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment',
      description:
        '<p>Attempts to cancel a service pipeline deployment on an <a>UpdateServicePipeline</a> action, if the deployment is <code>IN_PROGRESS</code>. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-svc-pipeline-update.html">Update a service pipeline</a> in the <i>Proton User guide</i>.</p> <p>The following list includes potential cancellation scenarios.</p> <ul> <li> <p>If the cancellation attempt succeeds, the resulting deployment state is <code>CANCELLED</code>.</p> </li> <li> <p>If the cancellation attempt fails, the resulting deployment state is <code>FAILED</code>.</p> </li> <li> <p>If the current <a>UpdateServicePipeline</a> action succeeds before the cancellation attempt starts, the resulting deployment state is <code>SUCCEEDED</code> and the cancellation attempt has no effect.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(CancelServicePipelineDeploymentInputSchema)
    .output(CancelServicePipelineDeploymentOutputSchema),
  postXAmzTargetAwsProton20200720CreateComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateComponent',
      description:
        '<p>Create an Proton component. A component is an infrastructure extension for a service instance.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateComponentInputSchema)
    .output(CreateComponentOutputSchema),
  postXAmzTargetAwsProton20200720CreateEnvironment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateEnvironment',
      description:
        '<p>Deploy a new environment. An Proton environment is created from an environment template that defines infrastructure and resources that can be shared across services.</p> <p class="title"> <b>You can provision environments using the following methods:</b> </p> <ul> <li> <p>Amazon Web Services-managed provisioning: Proton makes direct calls to provision your resources.</p> </li> <li> <p>Self-managed provisioning: Proton makes pull requests on your repository to provide compiled infrastructure as code (IaC) files that your IaC engine uses to provision resources.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-environments.html">Environments</a> and <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html">Provisioning methods</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateEnvironmentInputSchema)
    .output(CreateEnvironmentOutputSchema),
  postXAmzTargetAwsProton20200720CreateEnvironmentAccountConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection',
      description:
        '<p>Create an environment account connection in an environment account so that environment infrastructure resources can be provisioned in the environment account from a management account.</p> <p>An environment account connection is a secure bi-directional connection between a <i>management account</i> and an <i>environment account</i> that maintains authorization and permissions. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateEnvironmentAccountConnectionInputSchema)
    .output(CreateEnvironmentAccountConnectionOutputSchema),
  postXAmzTargetAwsProton20200720CreateEnvironmentTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate',
      description:
        '<p>Create an environment template for Proton. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-templates.html">Environment Templates</a> in the <i>Proton User Guide</i>.</p> <p>You can create an environment template in one of the two following ways:</p> <ul> <li> <p>Register and publish a <i>standard</i> environment template that instructs Proton to deploy and manage environment infrastructure.</p> </li> <li> <p>Register and publish a <i>customer managed</i> environment template that connects Proton to your existing provisioned infrastructure that you manage. Proton <i>doesn\'t</i> manage your existing provisioned infrastructure. To create an environment template for customer provisioned and managed infrastructure, include the <code>provisioning</code> parameter and set the value to <code>CUSTOMER_MANAGED</code>. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/template-create.html">Register and publish an environment template</a> in the <i>Proton User Guide</i>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(CreateEnvironmentTemplateInputSchema)
    .output(CreateEnvironmentTemplateOutputSchema),
  postXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion',
      description:
        "Create a new major or minor version of an environment template. A major version of an environment template is a version that <i>isn't</i> backwards compatible. A minor version of an environment template is a version that's backwards compatible within its major version.",
      successDescription: 'Success',
    })
    .input(CreateEnvironmentTemplateVersionInputSchema)
    .output(CreateEnvironmentTemplateVersionOutputSchema),
  postXAmzTargetAwsProton20200720CreateRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateRepository',
      description:
        '<p>Create and register a link to a repository. Proton uses the link to repeatedly access the repository, to either push to it (self-managed provisioning) or pull from it (template sync). You can share a linked repository across multiple resources (like environments using self-managed provisioning, or synced templates). When you create a repository link, Proton creates a <a href="https://docs.aws.amazon.com/proton/latest/userguide/using-service-linked-roles.html">service-linked role</a> for you.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a>, <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-template-authoring.html#ag-template-bundles">Template bundles</a>, and <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-template-sync-configs.html">Template sync configurations</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateRepositoryInputSchema)
    .output(CreateRepositoryOutputSchema),
  postXAmzTargetAwsProton20200720CreateService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateService',
      description:
        'Create an Proton service. An Proton service is an instantiation of a service template and often includes several service instances and pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-services.html">Services</a> in the <i>Proton User Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreateServiceInputSchema)
    .output(CreateServiceOutputSchema),
  postXAmzTargetAwsProton20200720CreateServiceInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateServiceInstance',
      description: 'Create a service instance.',
      successDescription: 'Success',
    })
    .input(CreateServiceInstanceInputSchema)
    .output(CreateServiceInstanceOutputSchema),
  postXAmzTargetAwsProton20200720CreateServiceSyncConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig',
      description: 'Create the Proton Ops configuration file.',
      successDescription: 'Success',
    })
    .input(CreateServiceSyncConfigInputSchema)
    .output(CreateServiceSyncConfigOutputSchema),
  postXAmzTargetAwsProton20200720CreateServiceTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateServiceTemplate',
      description:
        'Create a service template. The administrator creates a service template to define standardized infrastructure and an optional CI/CD service pipeline. Developers, in turn, select the service template from Proton. If the selected service template includes a service pipeline definition, they provide a link to their source code repository. Proton then deploys and manages the infrastructure defined by the selected service template. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-templates.html">Proton templates</a> in the <i>Proton User Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreateServiceTemplateInputSchema)
    .output(CreateServiceTemplateOutputSchema),
  postXAmzTargetAwsProton20200720CreateServiceTemplateVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion',
      description:
        "Create a new major or minor version of a service template. A major version of a service template is a version that <i>isn't</i> backward compatible. A minor version of a service template is a version that's backward compatible within its major version.",
      successDescription: 'Success',
    })
    .input(CreateServiceTemplateVersionInputSchema)
    .output(CreateServiceTemplateVersionOutputSchema),
  postXAmzTargetAwsProton20200720CreateTemplateSyncConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig',
      description:
        '<p>Set up a template to create new template versions automatically by tracking a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>When a commit is pushed to your linked repository, Proton checks for changes to your repository template bundles. If it detects a template bundle change, a new major or minor version of its template is created, if the version doesn’t already exist. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-template-sync-configs.html">Template sync configurations</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateTemplateSyncConfigInputSchema)
    .output(CreateTemplateSyncConfigOutputSchema),
  postXAmzTargetAwsProton20200720DeleteComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteComponent',
      description:
        '<p>Delete an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteComponentInputSchema)
    .output(DeleteComponentOutputSchema),
  postXAmzTargetAwsProton20200720DeleteEnvironment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteEnvironment',
      description: 'Delete an environment.',
      successDescription: 'Success',
    })
    .input(DeleteEnvironmentInputSchema)
    .output(DeleteEnvironmentOutputSchema),
  postXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection',
      description:
        '<p>In an environment account, delete an environment account connection.</p> <p>After you delete an environment account connection that’s in use by an Proton environment, Proton <i>can’t</i> manage the environment infrastructure resources until a new environment account connection is accepted for the environment account and associated environment. You\'re responsible for cleaning up provisioned resources that remain without an environment connection.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteEnvironmentAccountConnectionInputSchema)
    .output(DeleteEnvironmentAccountConnectionOutputSchema),
  postXAmzTargetAwsProton20200720DeleteEnvironmentTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate',
      description:
        'If no other major or minor versions of an environment template exist, delete the environment template.',
      successDescription: 'Success',
    })
    .input(DeleteEnvironmentTemplateInputSchema)
    .output(DeleteEnvironmentTemplateOutputSchema),
  postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion',
      description:
        "<p>If no other minor versions of an environment template exist, delete a major version of the environment template if it's not the <code>Recommended</code> version. Delete the <code>Recommended</code> version of the environment template if no other major versions or minor versions of the environment template exist. A major version of an environment template is a version that's not backward compatible.</p> <p>Delete a minor version of an environment template if it <i>isn't</i> the <code>Recommended</code> version. Delete a <code>Recommended</code> minor version of the environment template if no other minor versions of the environment template exist. A minor version of an environment template is a version that's backward compatible.</p>",
      successDescription: 'Success',
    })
    .input(DeleteEnvironmentTemplateVersionInputSchema)
    .output(DeleteEnvironmentTemplateVersionOutputSchema),
  postXAmzTargetAwsProton20200720DeleteRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteRepository',
      description: 'De-register and unlink your repository.',
      successDescription: 'Success',
    })
    .input(DeleteRepositoryInputSchema)
    .output(DeleteRepositoryOutputSchema),
  postXAmzTargetAwsProton20200720DeleteService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteService',
      description:
        '<p>Delete a service, with its instances and pipeline.</p> <note> <p>You can\'t delete a service if it has any service instances that have components attached to them.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteServiceInputSchema)
    .output(DeleteServiceOutputSchema),
  postXAmzTargetAwsProton20200720DeleteServiceSyncConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig',
      description: 'Delete the Proton Ops file.',
      successDescription: 'Success',
    })
    .input(DeleteServiceSyncConfigInputSchema)
    .output(DeleteServiceSyncConfigOutputSchema),
  postXAmzTargetAwsProton20200720DeleteServiceTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate',
      description:
        'If no other major or minor versions of the service template exist, delete the service template.',
      successDescription: 'Success',
    })
    .input(DeleteServiceTemplateInputSchema)
    .output(DeleteServiceTemplateOutputSchema),
  postXAmzTargetAwsProton20200720DeleteServiceTemplateVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion',
      description:
        "<p>If no other minor versions of a service template exist, delete a major version of the service template if it's not the <code>Recommended</code> version. Delete the <code>Recommended</code> version of the service template if no other major versions or minor versions of the service template exist. A major version of a service template is a version that <i>isn't</i> backwards compatible.</p> <p>Delete a minor version of a service template if it's not the <code>Recommended</code> version. Delete a <code>Recommended</code> minor version of the service template if no other minor versions of the service template exist. A minor version of a service template is a version that's backwards compatible.</p>",
      successDescription: 'Success',
    })
    .input(DeleteServiceTemplateVersionInputSchema)
    .output(DeleteServiceTemplateVersionOutputSchema),
  postXAmzTargetAwsProton20200720DeleteTemplateSyncConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig',
      description: 'Delete a template sync configuration.',
      successDescription: 'Success',
    })
    .input(DeleteTemplateSyncConfigInputSchema)
    .output(DeleteTemplateSyncConfigOutputSchema),
  postXAmzTargetAwsProton20200720GetAccountSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetAccountSettings',
      description: 'Get detail data for Proton account-wide settings.',
      successDescription: 'Success',
    })
    .input(GetAccountSettingsInputSchema)
    .output(GetAccountSettingsOutputSchema),
  postXAmzTargetAwsProton20200720GetComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetComponent',
      description:
        '<p>Get detailed data for a component.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetComponentInputSchema)
    .output(GetComponentOutputSchema),
  postXAmzTargetAwsProton20200720GetEnvironment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetEnvironment',
      description: 'Get detailed data for an environment.',
      successDescription: 'Success',
    })
    .input(GetEnvironmentInputSchema)
    .output(GetEnvironmentOutputSchema),
  postXAmzTargetAwsProton20200720GetEnvironmentAccountConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection',
      description:
        '<p>In an environment account, get the detailed data for an environment account connection.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetEnvironmentAccountConnectionInputSchema)
    .output(GetEnvironmentAccountConnectionOutputSchema),
  postXAmzTargetAwsProton20200720GetEnvironmentTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate',
      description: 'Get detailed data for an environment template.',
      successDescription: 'Success',
    })
    .input(GetEnvironmentTemplateInputSchema)
    .output(GetEnvironmentTemplateOutputSchema),
  postXAmzTargetAwsProton20200720GetEnvironmentTemplateVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion',
      description: 'Get detailed data for a major or minor version of an environment template.',
      successDescription: 'Success',
    })
    .input(GetEnvironmentTemplateVersionInputSchema)
    .output(GetEnvironmentTemplateVersionOutputSchema),
  postXAmzTargetAwsProton20200720GetRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetRepository',
      description: 'Get detail data for a linked repository.',
      successDescription: 'Success',
    })
    .input(GetRepositoryInputSchema)
    .output(GetRepositoryOutputSchema),
  postXAmzTargetAwsProton20200720GetRepositorySyncStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus',
      description:
        '<p>Get the sync status of a repository used for Proton template sync. For more information about template sync, see .</p> <note> <p>A repository sync status isn\'t tied to the Proton Repository resource (or any other Proton resource). Therefore, tags on an Proton Repository resource have no effect on this action. Specifically, you can\'t use these tags to control access to this action using Attribute-based access control (ABAC).</p> <p>For more information about ABAC, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/security_iam_service-with-iam.html#security_iam_service-with-iam-tags">ABAC</a> in the <i>Proton User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetRepositorySyncStatusInputSchema)
    .output(GetRepositorySyncStatusOutputSchema),
  postXAmzTargetAwsProton20200720GetResourcesSummary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetResourcesSummary',
      description:
        '<p>Get counts of Proton resources.</p> <p>For infrastructure-provisioning resources (environments, services, service instances, pipelines), the action returns staleness counts. A resource is stale when it\'s behind the recommended version of the Proton template that it uses and it needs an update to become current.</p> <p>The action returns staleness counts (counts of resources that are up-to-date, behind a template major version, or behind a template minor version), the total number of resources, and the number of resources that are in a failed state, grouped by resource type. Components, environments, and service templates return less information - see the <code>components</code>, <code>environments</code>, and <code>serviceTemplates</code> field descriptions.</p> <p>For context, the action also returns the total number of each type of Proton template in the Amazon Web Services account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/monitoring-dashboard.html">Proton dashboard</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetResourcesSummaryInputSchema)
    .output(GetResourcesSummaryOutputSchema),
  postXAmzTargetAwsProton20200720GetService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetService',
      description: 'Get detailed data for a service.',
      successDescription: 'Success',
    })
    .input(GetServiceInputSchema)
    .output(GetServiceOutputSchema),
  postXAmzTargetAwsProton20200720GetServiceInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetServiceInstance',
      description:
        'Get detailed data for a service instance. A service instance is an instantiation of service template and it runs in a specific environment.',
      successDescription: 'Success',
    })
    .input(GetServiceInstanceInputSchema)
    .output(GetServiceInstanceOutputSchema),
  postXAmzTargetAwsProton20200720GetServiceInstanceSyncStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus',
      description: 'Get the status of the synced service instance.',
      successDescription: 'Success',
    })
    .input(GetServiceInstanceSyncStatusInputSchema)
    .output(GetServiceInstanceSyncStatusOutputSchema),
  postXAmzTargetAwsProton20200720GetServiceSyncBlockerSummary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary',
      description: 'Get detailed data for the service sync blocker summary.',
      successDescription: 'Success',
    })
    .input(GetServiceSyncBlockerSummaryInputSchema)
    .output(GetServiceSyncBlockerSummaryOutputSchema),
  postXAmzTargetAwsProton20200720GetServiceSyncConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig',
      description: 'Get detailed information for the service sync configuration.',
      successDescription: 'Success',
    })
    .input(GetServiceSyncConfigInputSchema)
    .output(GetServiceSyncConfigOutputSchema),
  postXAmzTargetAwsProton20200720GetServiceTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetServiceTemplate',
      description: 'Get detailed data for a service template.',
      successDescription: 'Success',
    })
    .input(GetServiceTemplateInputSchema)
    .output(GetServiceTemplateOutputSchema),
  postXAmzTargetAwsProton20200720GetServiceTemplateVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion',
      description: 'Get detailed data for a major or minor version of a service template.',
      successDescription: 'Success',
    })
    .input(GetServiceTemplateVersionInputSchema)
    .output(GetServiceTemplateVersionOutputSchema),
  postXAmzTargetAwsProton20200720GetTemplateSyncConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig',
      description: 'Get detail data for a template sync configuration.',
      successDescription: 'Success',
    })
    .input(GetTemplateSyncConfigInputSchema)
    .output(GetTemplateSyncConfigOutputSchema),
  postXAmzTargetAwsProton20200720GetTemplateSyncStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus',
      description: 'Get the status of a template sync.',
      successDescription: 'Success',
    })
    .input(GetTemplateSyncStatusInputSchema)
    .output(GetTemplateSyncStatusOutputSchema),
  postXAmzTargetAwsProton20200720ListComponentOutputs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListComponentOutputs',
      description:
        '<p>Get a list of component Infrastructure as Code (IaC) outputs.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        componentName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The name of the component whose outputs you want.' }),
        ),
      }),
    )
    .output(ListComponentOutputsOutputSchema),
  postXAmzTargetAwsProton20200720ListComponentProvisionedResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources',
      description:
        '<p>List provisioned resources for a component with details.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        componentName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the component whose provisioned resources you want.',
            }),
        ),
      }),
    )
    .output(ListComponentProvisionedResourcesOutputSchema),
  postXAmzTargetAwsProton20200720ListComponents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListComponents',
      description:
        '<p>List components with summary data. You can filter the result list by environment, service, or a single service instance.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        environmentName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of an environment for result list filtering. Proton returns components associated with the environment or attached to service instances running in it.',
              }),
          )
          .exactOptional(),
        serviceInstanceName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of a service instance for result list filtering. Proton returns the component attached to the service instance, if any.',
              }),
          )
          .exactOptional(),
        serviceName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of a service for result list filtering. Proton returns components attached to service instances of the service.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListComponentsOutputSchema),
  postXAmzTargetAwsProton20200720ListEnvironmentAccountConnections: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections',
      description:
        '<p>View a list of environment account connections.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        environmentName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  "The environment name that's associated with each listed environment account connection.",
              }),
          )
          .exactOptional(),
        requestedBy: z.intersection(
          EnvironmentAccountConnectionRequesterAccountTypeSchema,
          z
            .any()
            .meta({
              description:
                'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
            }),
        ),
        statuses: z
          .intersection(
            EnvironmentAccountConnectionStatusListSchema,
            z
              .any()
              .meta({
                description: 'The status details for each listed environment account connection.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEnvironmentAccountConnectionsOutputSchema),
  postXAmzTargetAwsProton20200720ListEnvironmentOutputs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs',
      description: 'List the infrastructure as code outputs for your environment.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        environmentName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The environment name.' }),
        ),
      }),
    )
    .output(ListEnvironmentOutputsOutputSchema),
  postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources',
      description: 'List the provisioned resources for your environment.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        environmentName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The environment name.' }),
        ),
      }),
    )
    .output(ListEnvironmentProvisionedResourcesOutputSchema),
  postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions',
      description: 'List major or minor versions of an environment template with detail data.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        majorVersion: z
          .intersection(
            TemplateVersionPartSchema,
            z
              .any()
              .meta({
                description:
                  '<p>To view a list of minor of versions under a major version of an environment template, include <code>major Version</code>.</p> <p>To view a list of major versions of an environment template, <i>exclude</i> <code>major Version</code>.</p>',
              }),
          )
          .exactOptional(),
        templateName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The name of the environment template.' }),
        ),
      }),
    )
    .output(ListEnvironmentTemplateVersionsOutputSchema),
  postXAmzTargetAwsProton20200720ListEnvironmentTemplates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates',
      description: 'List environment templates.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListEnvironmentTemplatesOutputSchema),
  postXAmzTargetAwsProton20200720ListEnvironments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListEnvironments',
      description: 'List environments with detail data summaries.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        environmentTemplates: z
          .intersection(
            EnvironmentTemplateFilterListSchema,
            z.any().meta({ description: 'An array of the versions of the environment template.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEnvironmentsOutputSchema),
  postXAmzTargetAwsProton20200720ListRepositories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListRepositories',
      description: 'List linked repositories with detail data.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListRepositoriesOutputSchema),
  postXAmzTargetAwsProton20200720ListRepositorySyncDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions',
      description: 'List repository sync definitions with detail data.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z.any().meta({ description: 'The repository name.' }),
        ),
        repositoryProvider: z.intersection(
          RepositoryProviderSchema,
          z.any().meta({ description: 'The repository provider.' }),
        ),
        syncType: z.intersection(
          SyncTypeSchema,
          z
            .any()
            .meta({
              description: 'The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.',
            }),
        ),
      }),
    )
    .output(ListRepositorySyncDefinitionsOutputSchema),
  postXAmzTargetAwsProton20200720ListServiceInstanceOutputs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs',
      description: 'Get a list service of instance Infrastructure as Code (IaC) outputs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        serviceInstanceName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The name of the service instance whose outputs you want.' }),
        ),
        serviceName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the service that <code>serviceInstanceName</code> is associated to.',
            }),
        ),
      }),
    )
    .output(ListServiceInstanceOutputsOutputSchema),
  postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources',
      description: 'List provisioned resources for a service instance with details.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        serviceInstanceName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the service instance whose provisioned resources you want.',
            }),
        ),
        serviceName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the service that <code>serviceInstanceName</code> is associated to.',
            }),
        ),
      }),
    )
    .output(ListServiceInstanceProvisionedResourcesOutputSchema),
  postXAmzTargetAwsProton20200720ListServiceInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListServiceInstances',
      description:
        'List service instances with summary data. This action lists service instances of all services in the Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            ListServiceInstancesFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'An array of filtering criteria that scope down the result list. By default, all service instances in the Amazon Web Services account are returned.',
              }),
          )
          .exactOptional(),
        serviceName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the service that the service instance belongs to.',
              }),
          )
          .exactOptional(),
        sortBy: z
          .intersection(
            ListServiceInstancesSortBySchema,
            z
              .any()
              .meta({
                description:
                  '<p>The field that the result list is sorted by.</p> <p>When you choose to sort by <code>serviceName</code>, service instances within each service are sorted by service instance name.</p> <p>Default: <code>serviceName</code> </p>',
              }),
          )
          .exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Result list sort order.</p> <p>Default: <code>ASCENDING</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListServiceInstancesOutputSchema),
  postXAmzTargetAwsProton20200720ListServicePipelineOutputs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs',
      description: 'Get a list of service pipeline Infrastructure as Code (IaC) outputs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        serviceName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({ description: "The name of the service whose pipeline's outputs you want." }),
        ),
      }),
    )
    .output(ListServicePipelineOutputsOutputSchema),
  postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources',
      description: 'List provisioned resources for a service and pipeline with details.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        serviceName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description:
                "The name of the service whose pipeline's provisioned resources you want.",
            }),
        ),
      }),
    )
    .output(ListServicePipelineProvisionedResourcesOutputSchema),
  postXAmzTargetAwsProton20200720ListServiceTemplateVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions',
      description: 'List major or minor versions of a service template with detail data.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        majorVersion: z
          .intersection(
            TemplateVersionPartSchema,
            z
              .any()
              .meta({
                description:
                  '<p>To view a list of minor of versions under a major version of a service template, include <code>major Version</code>.</p> <p>To view a list of major versions of a service template, <i>exclude</i> <code>major Version</code>.</p>',
              }),
          )
          .exactOptional(),
        templateName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The name of the service template.' }),
        ),
      }),
    )
    .output(ListServiceTemplateVersionsOutputSchema),
  postXAmzTargetAwsProton20200720ListServiceTemplates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
      description: 'List service templates with detail data.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListServiceTemplatesOutputSchema),
  postXAmzTargetAwsProton20200720ListServices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListServices',
      description: 'List services with summaries of detail data.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListServicesOutputSchema),
  postXAmzTargetAwsProton20200720ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.ListTagsForResource',
      description:
        'List tags for a resource. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description: 'The Amazon Resource Name (ARN) of the resource for the listed tags.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema),
  postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChange: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange',
      description:
        '<p>Notify Proton of status changes to a provisioned resource when you use self-managed provisioning.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(NotifyResourceDeploymentStatusChangeInputSchema)
    .output(NotifyResourceDeploymentStatusChangeOutputSchema),
  postXAmzTargetAwsProton20200720RejectEnvironmentAccountConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection',
      description:
        '<p>In a management account, reject an environment account connection from another environment account.</p> <p>After you reject an environment account connection request, you <i>can\'t</i> accept or use the rejected environment account connection.</p> <p>You <i>can’t</i> reject an environment account connection that\'s connected to an environment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(RejectEnvironmentAccountConnectionInputSchema)
    .output(RejectEnvironmentAccountConnectionOutputSchema),
  postXAmzTargetAwsProton20200720TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.TagResource',
      description:
        '<p>Tag a resource. A tag is a key-value pair of metadata that you associate with an Proton resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema),
  postXAmzTargetAwsProton20200720UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UntagResource',
      description:
        '<p>Remove a customer tag from a resource. A tag is a key-value pair of metadata associated with an Proton resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema),
  postXAmzTargetAwsProton20200720UpdateAccountSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateAccountSettings',
      description:
        'Update Proton settings that are used for multiple services in the Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(UpdateAccountSettingsInputSchema)
    .output(UpdateAccountSettingsOutputSchema),
  postXAmzTargetAwsProton20200720UpdateComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateComponent',
      description:
        '<p>Update a component.</p> <p>There are a few modes for updating a component. The <code>deploymentType</code> field defines the mode.</p> <note> <p>You can\'t update a component while its deployment status, or the deployment status of a service instance attached to it, is <code>IN_PROGRESS</code>.</p> </note> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateComponentInputSchema)
    .output(UpdateComponentOutputSchema),
  postXAmzTargetAwsProton20200720UpdateEnvironment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateEnvironment',
      description:
        "<p>Update an environment.</p> <p>If the environment is associated with an environment account connection, <i>don't</i> update or include the <code>protonServiceRoleArn</code> and <code>provisioningRepository</code> parameter to update or connect to an environment account connection.</p> <p>You can only update to a new environment account connection if that connection was created in the same environment account that the current environment account connection was created in. The account connection must also be associated with the current environment.</p> <p>If the environment <i>isn't</i> associated with an environment account connection, <i>don't</i> update or include the <code>environmentAccountConnectionId</code> parameter. You <i>can't</i> update or connect the environment to an environment account connection if it <i>isn't</i> already associated with an environment connection.</p> <p>You can update either the <code>environmentAccountConnectionId</code> or <code>protonServiceRoleArn</code> parameter and value. You can’t update both.</p> <p>If the environment was configured for Amazon Web Services-managed provisioning, omit the <code>provisioningRepository</code> parameter.</p> <p>If the environment was configured for self-managed provisioning, specify the <code>provisioningRepository</code> parameter and omit the <code>protonServiceRoleArn</code> and <code>environmentAccountConnectionId</code> parameters.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/proton/latest/userguide/ag-environments.html\">Environments</a> and <a href=\"https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html\">Provisioning methods</a> in the <i>Proton User Guide</i>.</p> <p>There are four modes for updating an environment. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include minor or major version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can also specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can also specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
      successDescription: 'Success',
    })
    .input(UpdateEnvironmentInputSchema)
    .output(UpdateEnvironmentOutputSchema),
  postXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection',
      description:
        '<p>In an environment account, update an environment account connection to use a new IAM role.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateEnvironmentAccountConnectionInputSchema)
    .output(UpdateEnvironmentAccountConnectionOutputSchema),
  postXAmzTargetAwsProton20200720UpdateEnvironmentTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate',
      description: 'Update an environment template.',
      successDescription: 'Success',
    })
    .input(UpdateEnvironmentTemplateInputSchema)
    .output(UpdateEnvironmentTemplateOutputSchema),
  postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion',
      description: 'Update a major or minor version of an environment template.',
      successDescription: 'Success',
    })
    .input(UpdateEnvironmentTemplateVersionInputSchema)
    .output(UpdateEnvironmentTemplateVersionOutputSchema),
  postXAmzTargetAwsProton20200720UpdateService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateService',
      description:
        '<p>Edit a service description or use a spec to add and delete service instances.</p> <note> <p>Existing service instances and the service pipeline <i>can\'t</i> be edited using this API. They can only be deleted.</p> </note> <p>Use the <code>description</code> parameter to modify the description.</p> <p>Edit the <code>spec</code> parameter to add or delete instances.</p> <note> <p>You can\'t delete a service instance (remove it from the spec) if it has an attached component.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateServiceInputSchema)
    .output(UpdateServiceOutputSchema),
  postXAmzTargetAwsProton20200720UpdateServiceInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceInstance',
      description:
        '<p>Update a service instance.</p> <p>There are a few modes for updating a service instance. The <code>deploymentType</code> field defines the mode.</p> <note> <p>You can\'t update a service instance while its deployment status, or the deployment status of a component attached to it, is <code>IN_PROGRESS</code>.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateServiceInstanceInputSchema)
    .output(UpdateServiceInstanceOutputSchema),
  postXAmzTargetAwsProton20200720UpdateServicePipeline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateServicePipeline',
      description:
        "<p>Update the service pipeline.</p> <p>There are four modes for updating a service pipeline. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) major and minor version of the current template by default. You can specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
      successDescription: 'Success',
    })
    .input(UpdateServicePipelineInputSchema)
    .output(UpdateServicePipelineOutputSchema),
  postXAmzTargetAwsProton20200720UpdateServiceSyncBlocker: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker',
      description: 'Update the service sync blocker by resolving it.',
      successDescription: 'Success',
    })
    .input(UpdateServiceSyncBlockerInputSchema)
    .output(UpdateServiceSyncBlockerOutputSchema),
  postXAmzTargetAwsProton20200720UpdateServiceSyncConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig',
      description: 'Update the Proton Ops config file.',
      successDescription: 'Success',
    })
    .input(UpdateServiceSyncConfigInputSchema)
    .output(UpdateServiceSyncConfigOutputSchema),
  postXAmzTargetAwsProton20200720UpdateServiceTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate',
      description: 'Update a service template.',
      successDescription: 'Success',
    })
    .input(UpdateServiceTemplateInputSchema)
    .output(UpdateServiceTemplateOutputSchema),
  postXAmzTargetAwsProton20200720UpdateServiceTemplateVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion',
      description: 'Update a major or minor version of a service template.',
      successDescription: 'Success',
    })
    .input(UpdateServiceTemplateVersionInputSchema)
    .output(UpdateServiceTemplateVersionOutputSchema),
  postXAmzTargetAwsProton20200720UpdateTemplateSyncConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig',
      description:
        'Update template sync configuration parameters, except for the <code>templateName</code> and <code>templateType</code>. Repository details (branch, name, and provider) should be of a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
      successDescription: 'Success',
    })
    .input(UpdateTemplateSyncConfigInputSchema)
    .output(UpdateTemplateSyncConfigOutputSchema),
}
