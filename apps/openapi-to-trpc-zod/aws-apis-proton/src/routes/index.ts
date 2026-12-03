import { initTRPC } from '@trpc/server'
import { XAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionRouter } from './x-amz-target-aws-proton20200720-accept-environment-account-connection'
import { XAmzTargetAwsProton20200720CancelComponentDeploymentRouter } from './x-amz-target-aws-proton20200720-cancel-component-deployment'
import { XAmzTargetAwsProton20200720CancelEnvironmentDeploymentRouter } from './x-amz-target-aws-proton20200720-cancel-environment-deployment'
import { XAmzTargetAwsProton20200720CancelServiceInstanceDeploymentRouter } from './x-amz-target-aws-proton20200720-cancel-service-instance-deployment'
import { XAmzTargetAwsProton20200720CancelServicePipelineDeploymentRouter } from './x-amz-target-aws-proton20200720-cancel-service-pipeline-deployment'
import { XAmzTargetAwsProton20200720CreateComponentRouter } from './x-amz-target-aws-proton20200720-create-component'
import { XAmzTargetAwsProton20200720CreateEnvironmentRouter } from './x-amz-target-aws-proton20200720-create-environment'
import { XAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionRouter } from './x-amz-target-aws-proton20200720-create-environment-account-connection'
import { XAmzTargetAwsProton20200720CreateEnvironmentTemplateRouter } from './x-amz-target-aws-proton20200720-create-environment-template'
import { XAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionRouter } from './x-amz-target-aws-proton20200720-create-environment-template-version'
import { XAmzTargetAwsProton20200720CreateRepositoryRouter } from './x-amz-target-aws-proton20200720-create-repository'
import { XAmzTargetAwsProton20200720CreateServiceRouter } from './x-amz-target-aws-proton20200720-create-service'
import { XAmzTargetAwsProton20200720CreateServiceInstanceRouter } from './x-amz-target-aws-proton20200720-create-service-instance'
import { XAmzTargetAwsProton20200720CreateServiceSyncConfigRouter } from './x-amz-target-aws-proton20200720-create-service-sync-config'
import { XAmzTargetAwsProton20200720CreateServiceTemplateRouter } from './x-amz-target-aws-proton20200720-create-service-template'
import { XAmzTargetAwsProton20200720CreateServiceTemplateVersionRouter } from './x-amz-target-aws-proton20200720-create-service-template-version'
import { XAmzTargetAwsProton20200720CreateTemplateSyncConfigRouter } from './x-amz-target-aws-proton20200720-create-template-sync-config'
import { XAmzTargetAwsProton20200720DeleteComponentRouter } from './x-amz-target-aws-proton20200720-delete-component'
import { XAmzTargetAwsProton20200720DeleteEnvironmentRouter } from './x-amz-target-aws-proton20200720-delete-environment'
import { XAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionRouter } from './x-amz-target-aws-proton20200720-delete-environment-account-connection'
import { XAmzTargetAwsProton20200720DeleteEnvironmentTemplateRouter } from './x-amz-target-aws-proton20200720-delete-environment-template'
import { XAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionRouter } from './x-amz-target-aws-proton20200720-delete-environment-template-version'
import { XAmzTargetAwsProton20200720DeleteRepositoryRouter } from './x-amz-target-aws-proton20200720-delete-repository'
import { XAmzTargetAwsProton20200720DeleteServiceRouter } from './x-amz-target-aws-proton20200720-delete-service'
import { XAmzTargetAwsProton20200720DeleteServiceSyncConfigRouter } from './x-amz-target-aws-proton20200720-delete-service-sync-config'
import { XAmzTargetAwsProton20200720DeleteServiceTemplateRouter } from './x-amz-target-aws-proton20200720-delete-service-template'
import { XAmzTargetAwsProton20200720DeleteServiceTemplateVersionRouter } from './x-amz-target-aws-proton20200720-delete-service-template-version'
import { XAmzTargetAwsProton20200720DeleteTemplateSyncConfigRouter } from './x-amz-target-aws-proton20200720-delete-template-sync-config'
import { XAmzTargetAwsProton20200720GetAccountSettingsRouter } from './x-amz-target-aws-proton20200720-get-account-settings'
import { XAmzTargetAwsProton20200720GetComponentRouter } from './x-amz-target-aws-proton20200720-get-component'
import { XAmzTargetAwsProton20200720GetEnvironmentRouter } from './x-amz-target-aws-proton20200720-get-environment'
import { XAmzTargetAwsProton20200720GetEnvironmentAccountConnectionRouter } from './x-amz-target-aws-proton20200720-get-environment-account-connection'
import { XAmzTargetAwsProton20200720GetEnvironmentTemplateRouter } from './x-amz-target-aws-proton20200720-get-environment-template'
import { XAmzTargetAwsProton20200720GetEnvironmentTemplateVersionRouter } from './x-amz-target-aws-proton20200720-get-environment-template-version'
import { XAmzTargetAwsProton20200720GetRepositoryRouter } from './x-amz-target-aws-proton20200720-get-repository'
import { XAmzTargetAwsProton20200720GetRepositorySyncStatusRouter } from './x-amz-target-aws-proton20200720-get-repository-sync-status'
import { XAmzTargetAwsProton20200720GetResourcesSummaryRouter } from './x-amz-target-aws-proton20200720-get-resources-summary'
import { XAmzTargetAwsProton20200720GetServiceRouter } from './x-amz-target-aws-proton20200720-get-service'
import { XAmzTargetAwsProton20200720GetServiceInstanceRouter } from './x-amz-target-aws-proton20200720-get-service-instance'
import { XAmzTargetAwsProton20200720GetServiceInstanceSyncStatusRouter } from './x-amz-target-aws-proton20200720-get-service-instance-sync-status'
import { XAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryRouter } from './x-amz-target-aws-proton20200720-get-service-sync-blocker-summary'
import { XAmzTargetAwsProton20200720GetServiceSyncConfigRouter } from './x-amz-target-aws-proton20200720-get-service-sync-config'
import { XAmzTargetAwsProton20200720GetServiceTemplateRouter } from './x-amz-target-aws-proton20200720-get-service-template'
import { XAmzTargetAwsProton20200720GetServiceTemplateVersionRouter } from './x-amz-target-aws-proton20200720-get-service-template-version'
import { XAmzTargetAwsProton20200720GetTemplateSyncConfigRouter } from './x-amz-target-aws-proton20200720-get-template-sync-config'
import { XAmzTargetAwsProton20200720GetTemplateSyncStatusRouter } from './x-amz-target-aws-proton20200720-get-template-sync-status'
import { XAmzTargetAwsProton20200720ListComponentOutputsRouter } from './x-amz-target-aws-proton20200720-list-component-outputs'
import { XAmzTargetAwsProton20200720ListComponentProvisionedResourcesRouter } from './x-amz-target-aws-proton20200720-list-component-provisioned-resources'
import { XAmzTargetAwsProton20200720ListComponentsRouter } from './x-amz-target-aws-proton20200720-list-components'
import { XAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsRouter } from './x-amz-target-aws-proton20200720-list-environment-account-connections'
import { XAmzTargetAwsProton20200720ListEnvironmentOutputsRouter } from './x-amz-target-aws-proton20200720-list-environment-outputs'
import { XAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesRouter } from './x-amz-target-aws-proton20200720-list-environment-provisioned-resources'
import { XAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsRouter } from './x-amz-target-aws-proton20200720-list-environment-template-versions'
import { XAmzTargetAwsProton20200720ListEnvironmentTemplatesRouter } from './x-amz-target-aws-proton20200720-list-environment-templates'
import { XAmzTargetAwsProton20200720ListEnvironmentsRouter } from './x-amz-target-aws-proton20200720-list-environments'
import { XAmzTargetAwsProton20200720ListRepositoriesRouter } from './x-amz-target-aws-proton20200720-list-repositories'
import { XAmzTargetAwsProton20200720ListRepositorySyncDefinitionsRouter } from './x-amz-target-aws-proton20200720-list-repository-sync-definitions'
import { XAmzTargetAwsProton20200720ListServiceInstanceOutputsRouter } from './x-amz-target-aws-proton20200720-list-service-instance-outputs'
import { XAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesRouter } from './x-amz-target-aws-proton20200720-list-service-instance-provisioned-resources'
import { XAmzTargetAwsProton20200720ListServiceInstancesRouter } from './x-amz-target-aws-proton20200720-list-service-instances'
import { XAmzTargetAwsProton20200720ListServicePipelineOutputsRouter } from './x-amz-target-aws-proton20200720-list-service-pipeline-outputs'
import { XAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesRouter } from './x-amz-target-aws-proton20200720-list-service-pipeline-provisioned-resources'
import { XAmzTargetAwsProton20200720ListServiceTemplateVersionsRouter } from './x-amz-target-aws-proton20200720-list-service-template-versions'
import { XAmzTargetAwsProton20200720ListServiceTemplatesRouter } from './x-amz-target-aws-proton20200720-list-service-templates'
import { XAmzTargetAwsProton20200720ListServicesRouter } from './x-amz-target-aws-proton20200720-list-services'
import { XAmzTargetAwsProton20200720ListTagsForResourceRouter } from './x-amz-target-aws-proton20200720-list-tags-for-resource'
import { XAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeRouter } from './x-amz-target-aws-proton20200720-notify-resource-deployment-status-change'
import { XAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionRouter } from './x-amz-target-aws-proton20200720-reject-environment-account-connection'
import { XAmzTargetAwsProton20200720TagResourceRouter } from './x-amz-target-aws-proton20200720-tag-resource'
import { XAmzTargetAwsProton20200720UntagResourceRouter } from './x-amz-target-aws-proton20200720-untag-resource'
import { XAmzTargetAwsProton20200720UpdateAccountSettingsRouter } from './x-amz-target-aws-proton20200720-update-account-settings'
import { XAmzTargetAwsProton20200720UpdateComponentRouter } from './x-amz-target-aws-proton20200720-update-component'
import { XAmzTargetAwsProton20200720UpdateEnvironmentRouter } from './x-amz-target-aws-proton20200720-update-environment'
import { XAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionRouter } from './x-amz-target-aws-proton20200720-update-environment-account-connection'
import { XAmzTargetAwsProton20200720UpdateEnvironmentTemplateRouter } from './x-amz-target-aws-proton20200720-update-environment-template'
import { XAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionRouter } from './x-amz-target-aws-proton20200720-update-environment-template-version'
import { XAmzTargetAwsProton20200720UpdateServiceRouter } from './x-amz-target-aws-proton20200720-update-service'
import { XAmzTargetAwsProton20200720UpdateServiceInstanceRouter } from './x-amz-target-aws-proton20200720-update-service-instance'
import { XAmzTargetAwsProton20200720UpdateServicePipelineRouter } from './x-amz-target-aws-proton20200720-update-service-pipeline'
import { XAmzTargetAwsProton20200720UpdateServiceSyncBlockerRouter } from './x-amz-target-aws-proton20200720-update-service-sync-blocker'
import { XAmzTargetAwsProton20200720UpdateServiceSyncConfigRouter } from './x-amz-target-aws-proton20200720-update-service-sync-config'
import { XAmzTargetAwsProton20200720UpdateServiceTemplateRouter } from './x-amz-target-aws-proton20200720-update-service-template'
import { XAmzTargetAwsProton20200720UpdateServiceTemplateVersionRouter } from './x-amz-target-aws-proton20200720-update-service-template-version'
import { XAmzTargetAwsProton20200720UpdateTemplateSyncConfigRouter } from './x-amz-target-aws-proton20200720-update-template-sync-config'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAwsProton20200720AcceptEnvironmentAccountConnection:
    XAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionRouter,
  XAmzTargetAwsProton20200720CancelComponentDeployment:
    XAmzTargetAwsProton20200720CancelComponentDeploymentRouter,
  XAmzTargetAwsProton20200720CancelEnvironmentDeployment:
    XAmzTargetAwsProton20200720CancelEnvironmentDeploymentRouter,
  XAmzTargetAwsProton20200720CancelServiceInstanceDeployment:
    XAmzTargetAwsProton20200720CancelServiceInstanceDeploymentRouter,
  XAmzTargetAwsProton20200720CancelServicePipelineDeployment:
    XAmzTargetAwsProton20200720CancelServicePipelineDeploymentRouter,
  XAmzTargetAwsProton20200720CreateComponent: XAmzTargetAwsProton20200720CreateComponentRouter,
  XAmzTargetAwsProton20200720CreateEnvironment: XAmzTargetAwsProton20200720CreateEnvironmentRouter,
  XAmzTargetAwsProton20200720CreateEnvironmentAccountConnection:
    XAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionRouter,
  XAmzTargetAwsProton20200720CreateEnvironmentTemplate:
    XAmzTargetAwsProton20200720CreateEnvironmentTemplateRouter,
  XAmzTargetAwsProton20200720CreateEnvironmentTemplateVersion:
    XAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionRouter,
  XAmzTargetAwsProton20200720CreateRepository: XAmzTargetAwsProton20200720CreateRepositoryRouter,
  XAmzTargetAwsProton20200720CreateService: XAmzTargetAwsProton20200720CreateServiceRouter,
  XAmzTargetAwsProton20200720CreateServiceInstance:
    XAmzTargetAwsProton20200720CreateServiceInstanceRouter,
  XAmzTargetAwsProton20200720CreateServiceSyncConfig:
    XAmzTargetAwsProton20200720CreateServiceSyncConfigRouter,
  XAmzTargetAwsProton20200720CreateServiceTemplate:
    XAmzTargetAwsProton20200720CreateServiceTemplateRouter,
  XAmzTargetAwsProton20200720CreateServiceTemplateVersion:
    XAmzTargetAwsProton20200720CreateServiceTemplateVersionRouter,
  XAmzTargetAwsProton20200720CreateTemplateSyncConfig:
    XAmzTargetAwsProton20200720CreateTemplateSyncConfigRouter,
  XAmzTargetAwsProton20200720DeleteComponent: XAmzTargetAwsProton20200720DeleteComponentRouter,
  XAmzTargetAwsProton20200720DeleteEnvironment: XAmzTargetAwsProton20200720DeleteEnvironmentRouter,
  XAmzTargetAwsProton20200720DeleteEnvironmentAccountConnection:
    XAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionRouter,
  XAmzTargetAwsProton20200720DeleteEnvironmentTemplate:
    XAmzTargetAwsProton20200720DeleteEnvironmentTemplateRouter,
  XAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersion:
    XAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionRouter,
  XAmzTargetAwsProton20200720DeleteRepository: XAmzTargetAwsProton20200720DeleteRepositoryRouter,
  XAmzTargetAwsProton20200720DeleteService: XAmzTargetAwsProton20200720DeleteServiceRouter,
  XAmzTargetAwsProton20200720DeleteServiceSyncConfig:
    XAmzTargetAwsProton20200720DeleteServiceSyncConfigRouter,
  XAmzTargetAwsProton20200720DeleteServiceTemplate:
    XAmzTargetAwsProton20200720DeleteServiceTemplateRouter,
  XAmzTargetAwsProton20200720DeleteServiceTemplateVersion:
    XAmzTargetAwsProton20200720DeleteServiceTemplateVersionRouter,
  XAmzTargetAwsProton20200720DeleteTemplateSyncConfig:
    XAmzTargetAwsProton20200720DeleteTemplateSyncConfigRouter,
  XAmzTargetAwsProton20200720GetAccountSettings:
    XAmzTargetAwsProton20200720GetAccountSettingsRouter,
  XAmzTargetAwsProton20200720GetComponent: XAmzTargetAwsProton20200720GetComponentRouter,
  XAmzTargetAwsProton20200720GetEnvironment: XAmzTargetAwsProton20200720GetEnvironmentRouter,
  XAmzTargetAwsProton20200720GetEnvironmentAccountConnection:
    XAmzTargetAwsProton20200720GetEnvironmentAccountConnectionRouter,
  XAmzTargetAwsProton20200720GetEnvironmentTemplate:
    XAmzTargetAwsProton20200720GetEnvironmentTemplateRouter,
  XAmzTargetAwsProton20200720GetEnvironmentTemplateVersion:
    XAmzTargetAwsProton20200720GetEnvironmentTemplateVersionRouter,
  XAmzTargetAwsProton20200720GetRepository: XAmzTargetAwsProton20200720GetRepositoryRouter,
  XAmzTargetAwsProton20200720GetRepositorySyncStatus:
    XAmzTargetAwsProton20200720GetRepositorySyncStatusRouter,
  XAmzTargetAwsProton20200720GetResourcesSummary:
    XAmzTargetAwsProton20200720GetResourcesSummaryRouter,
  XAmzTargetAwsProton20200720GetService: XAmzTargetAwsProton20200720GetServiceRouter,
  XAmzTargetAwsProton20200720GetServiceInstance:
    XAmzTargetAwsProton20200720GetServiceInstanceRouter,
  XAmzTargetAwsProton20200720GetServiceInstanceSyncStatus:
    XAmzTargetAwsProton20200720GetServiceInstanceSyncStatusRouter,
  XAmzTargetAwsProton20200720GetServiceSyncBlockerSummary:
    XAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryRouter,
  XAmzTargetAwsProton20200720GetServiceSyncConfig:
    XAmzTargetAwsProton20200720GetServiceSyncConfigRouter,
  XAmzTargetAwsProton20200720GetServiceTemplate:
    XAmzTargetAwsProton20200720GetServiceTemplateRouter,
  XAmzTargetAwsProton20200720GetServiceTemplateVersion:
    XAmzTargetAwsProton20200720GetServiceTemplateVersionRouter,
  XAmzTargetAwsProton20200720GetTemplateSyncConfig:
    XAmzTargetAwsProton20200720GetTemplateSyncConfigRouter,
  XAmzTargetAwsProton20200720GetTemplateSyncStatus:
    XAmzTargetAwsProton20200720GetTemplateSyncStatusRouter,
  XAmzTargetAwsProton20200720ListComponentOutputs:
    XAmzTargetAwsProton20200720ListComponentOutputsRouter,
  XAmzTargetAwsProton20200720ListComponentProvisionedResources:
    XAmzTargetAwsProton20200720ListComponentProvisionedResourcesRouter,
  XAmzTargetAwsProton20200720ListComponents: XAmzTargetAwsProton20200720ListComponentsRouter,
  XAmzTargetAwsProton20200720ListEnvironmentAccountConnections:
    XAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsRouter,
  XAmzTargetAwsProton20200720ListEnvironmentOutputs:
    XAmzTargetAwsProton20200720ListEnvironmentOutputsRouter,
  XAmzTargetAwsProton20200720ListEnvironmentProvisionedResources:
    XAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesRouter,
  XAmzTargetAwsProton20200720ListEnvironmentTemplateVersions:
    XAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsRouter,
  XAmzTargetAwsProton20200720ListEnvironmentTemplates:
    XAmzTargetAwsProton20200720ListEnvironmentTemplatesRouter,
  XAmzTargetAwsProton20200720ListEnvironments: XAmzTargetAwsProton20200720ListEnvironmentsRouter,
  XAmzTargetAwsProton20200720ListRepositories: XAmzTargetAwsProton20200720ListRepositoriesRouter,
  XAmzTargetAwsProton20200720ListRepositorySyncDefinitions:
    XAmzTargetAwsProton20200720ListRepositorySyncDefinitionsRouter,
  XAmzTargetAwsProton20200720ListServiceInstanceOutputs:
    XAmzTargetAwsProton20200720ListServiceInstanceOutputsRouter,
  XAmzTargetAwsProton20200720ListServiceInstanceProvisionedResources:
    XAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesRouter,
  XAmzTargetAwsProton20200720ListServiceInstances:
    XAmzTargetAwsProton20200720ListServiceInstancesRouter,
  XAmzTargetAwsProton20200720ListServicePipelineOutputs:
    XAmzTargetAwsProton20200720ListServicePipelineOutputsRouter,
  XAmzTargetAwsProton20200720ListServicePipelineProvisionedResources:
    XAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesRouter,
  XAmzTargetAwsProton20200720ListServiceTemplateVersions:
    XAmzTargetAwsProton20200720ListServiceTemplateVersionsRouter,
  XAmzTargetAwsProton20200720ListServiceTemplates:
    XAmzTargetAwsProton20200720ListServiceTemplatesRouter,
  XAmzTargetAwsProton20200720ListServices: XAmzTargetAwsProton20200720ListServicesRouter,
  XAmzTargetAwsProton20200720ListTagsForResource:
    XAmzTargetAwsProton20200720ListTagsForResourceRouter,
  XAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChange:
    XAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeRouter,
  XAmzTargetAwsProton20200720RejectEnvironmentAccountConnection:
    XAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionRouter,
  XAmzTargetAwsProton20200720TagResource: XAmzTargetAwsProton20200720TagResourceRouter,
  XAmzTargetAwsProton20200720UntagResource: XAmzTargetAwsProton20200720UntagResourceRouter,
  XAmzTargetAwsProton20200720UpdateAccountSettings:
    XAmzTargetAwsProton20200720UpdateAccountSettingsRouter,
  XAmzTargetAwsProton20200720UpdateComponent: XAmzTargetAwsProton20200720UpdateComponentRouter,
  XAmzTargetAwsProton20200720UpdateEnvironment: XAmzTargetAwsProton20200720UpdateEnvironmentRouter,
  XAmzTargetAwsProton20200720UpdateEnvironmentAccountConnection:
    XAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionRouter,
  XAmzTargetAwsProton20200720UpdateEnvironmentTemplate:
    XAmzTargetAwsProton20200720UpdateEnvironmentTemplateRouter,
  XAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersion:
    XAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionRouter,
  XAmzTargetAwsProton20200720UpdateService: XAmzTargetAwsProton20200720UpdateServiceRouter,
  XAmzTargetAwsProton20200720UpdateServiceInstance:
    XAmzTargetAwsProton20200720UpdateServiceInstanceRouter,
  XAmzTargetAwsProton20200720UpdateServicePipeline:
    XAmzTargetAwsProton20200720UpdateServicePipelineRouter,
  XAmzTargetAwsProton20200720UpdateServiceSyncBlocker:
    XAmzTargetAwsProton20200720UpdateServiceSyncBlockerRouter,
  XAmzTargetAwsProton20200720UpdateServiceSyncConfig:
    XAmzTargetAwsProton20200720UpdateServiceSyncConfigRouter,
  XAmzTargetAwsProton20200720UpdateServiceTemplate:
    XAmzTargetAwsProton20200720UpdateServiceTemplateRouter,
  XAmzTargetAwsProton20200720UpdateServiceTemplateVersion:
    XAmzTargetAwsProton20200720UpdateServiceTemplateVersionRouter,
  XAmzTargetAwsProton20200720UpdateTemplateSyncConfig:
    XAmzTargetAwsProton20200720UpdateTemplateSyncConfigRouter,
})
