import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AuthAuthenticatePayloadSchema,
  AuthAuthenticateResponseSchema,
  AuthOauthPayloadSchema,
  BackupBackupPayloadSchema,
  BackupRestorePayloadSchema,
  ContainersContainerGpusResponseSchema,
  CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  CustomtemplatesFileResponseSchema,
  DockerDashboardResponseSchema,
  EdgeStackPayloadSchema,
  EdgegroupsDecoratedEdgeGroupSchema,
  EdgegroupsEdgeGroupCreatePayloadSchema,
  EdgejobsEdgeJobCreateFromFileContentPayloadSchema,
  EdgejobsEdgeJobFileResponseSchema,
  EdgejobsFileResponseSchema,
  EdgejobsTaskContainerSchema,
  EdgestacksStackFileResponseSchema,
  EndpointgroupsEndpointGroupCreatePayloadSchema,
  EndpointgroupsEndpointGroupResponseSchema,
  EndpointsDockerhubStatusResponseSchema,
  EndpointsEndpointDeleteBatchPayloadSchema,
  EndpointsEndpointUpdateRelationsPayloadSchema,
  EndpointsEnvironmentSummaryCountsResponseSchema,
  GitopsFileResponseSchema,
  GitopsRepositoryFilePreviewPayloadSchema,
  ImagesImageResponseSchema,
  KubernetesDescribeResourceResponseSchema,
  KubernetesK8sApplicationResourceSchema,
  KubernetesK8sApplicationSchema,
  KubernetesK8sClusterRoleBindingSchema,
  KubernetesK8sClusterRoleSchema,
  KubernetesK8sConfigMapSchema,
  KubernetesK8sCronJobSchema,
  KubernetesK8sDashboardSchema,
  KubernetesK8sEventSchema,
  KubernetesK8sIngressClassSchema,
  KubernetesK8sIngressControllerSchema,
  KubernetesK8sIngressInfoSchema,
  KubernetesK8sIngressPathSchema,
  KubernetesK8sIngressTLSSchema,
  KubernetesK8sJobSchema,
  KubernetesK8sPersistentVolumeClaimSchema,
  KubernetesK8sPersistentVolumeSchema,
  KubernetesK8sPodTemplateSchema,
  KubernetesK8sResourceQuotaSchema,
  KubernetesK8sRoleBindingSchema,
  KubernetesK8sRoleSchema,
  KubernetesK8sSecretSchema,
  KubernetesK8sServiceAccountSchema,
  KubernetesK8sServiceInfoSchema,
  KubernetesK8sServiceIngressSchema,
  KubernetesK8sServicePortSchema,
  KubernetesK8sStorageClassSchema,
  KubernetesK8sVolumeInfoSchema,
  KubernetesKubernetesCreateNamespaceResponseSchema,
  KubernetesKubernetesDeploymentListResponseSchema,
  KubernetesKubernetesDeploymentResponseSchema,
  KubernetesKubernetesNodeResponseSchema,
  KubernetesKubernetesPodListResponseSchema,
  KubernetesKubernetesReplicaSetListResponseSchema,
  KubernetesKubernetesResourceQuotaListResponseSchema,
  KubernetesKubernetesVersionResponseSchema,
  KubernetesManifestDryRunResponseSchema,
  LdapCheckPayloadSchema,
  MotdMotdSchema,
  PortainerAPIKeySchema,
  PortainerAutoUpdateSettingsSchema,
  PortainerCustomTemplatePlatformSchema,
  PortainerCustomTemplateSchema,
  PortainerCustomTemplateVariableDefinitionSchema,
  PortainerEcrDataSchema,
  PortainerEdgeGroupSchema,
  PortainerEdgeJobSchema,
  PortainerEdgeStackDeploymentTypeSchema,
  PortainerEdgeStackSchema,
  PortainerEdgeStackStatusTypeSchema,
  PortainerEndpointGroupSchema,
  PortainerEndpointSchema,
  PortainerHelmUserRepositorySchema,
  PortainerK8sNamespaceInfoSchema,
  PortainerK8sNodesLimitsSchema,
  PortainerKubernetesDataSchema,
  PortainerPairSchema,
  PortainerQuayRegistryDataSchema,
  PortainerRegistryAccessesSchema,
  PortainerRegistrySchema,
  PortainerResourceControlSchema,
  PortainerRoleSchema,
  PortainerSSLSettingsSchema,
  PortainerSettingsSchema,
  PortainerSourceSchema,
  PortainerStackSchema,
  PortainerStackTypeSchema,
  PortainerTagSchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerTeamMembershipSchema,
  PortainerTeamSchema,
  PortainerUserAccessPoliciesSchema,
  PortainerUserSchema,
  PortainerWebhookSchema,
  RegistriesRegistryCreatePayloadSchema,
  RegistriesRegistryPingPayloadSchema,
  RegistriesRegistryPingResponseSchema,
  ReleaseReleaseElementSchema,
  ReleaseReleaseSchema,
  ResourcecontrolsResourceControlCreatePayloadSchema,
  SettingsPublicSettingsResponseSchema,
  SettingsSettingsUpdatePayloadSchema,
  SourcesConnectionTestResultSchema,
  SourcesGitAuthenticationUpdatePayloadSchema,
  SourcesGitSourceCreatePayloadSchema,
  SourcesSourceDetailSchema,
  SourcesSourceSchema,
  SourcesWorkflowSchema,
  SslSslUpdatePayloadSchema,
  StacksCreateKubernetesStackResponseSchema,
  StacksStackFileResponseSchema,
  StacksStackResponseSchema,
  SwarmServiceUpdateResponseSchema,
  SystemNodesCountResponseSchema,
  SystemStatusSchema,
  SystemSystemInfoResponseSchema,
  SystemVersionResponseSchema,
  TagsTagCreatePayloadSchema,
  TeammembershipsTeamMembershipCreatePayloadSchema,
  TeamsTeamCreatePayloadSchema,
  TemplatesFileResponseSchema,
  TemplatesListResponseSchema,
  UsersAccessTokenResponseSchema,
  UsersAdminInitPayloadSchema,
  UsersEffectiveAccessEntrySchema,
  UsersHelmUserRepositoryResponseSchema,
  UsersThemePayloadSchema,
  UsersUserCreatePayloadSchema,
  V1PersistentVolumeAccessModeSchema,
  V1PersistentVolumeModeSchema,
  V1PersistentVolumeReclaimPolicySchema,
  V1beta1NodeMetricsListSchema,
  V1beta1NodeMetricsSchema,
  V1beta1PodMetricsListSchema,
  V1beta1PodMetricsSchema,
  WebhooksWebhookCreatePayloadSchema,
  WorkflowsStatusSummarySchema,
  WorkflowsWorkflowSchema,
} from './components'

export const contract = {
  postAuth: oc
    .route({
      method: 'POST',
      path: '/auth',
      tags: ['auth'],
      summary: 'Authenticate',
      description:
        '**Access policy**: public\nUse this environment(endpoint) to authenticate against Portainer using a username and password.',
      successDescription: 'Success',
    })
    .input(AuthAuthenticatePayloadSchema)
    .output(AuthAuthenticateResponseSchema),
  postAuthLogout: oc.route({
    method: 'POST',
    path: '/auth/logout',
    tags: ['auth'],
    summary: 'Logout',
    description: '**Access policy**: public',
    successStatus: 204,
    successDescription: 'Success',
  }),
  postAuthOauthValidate: oc
    .route({
      method: 'POST',
      path: '/auth/oauth/validate',
      tags: ['auth'],
      summary: 'Authenticate with OAuth',
      description: '**Access policy**: public',
      successDescription: 'Success',
    })
    .input(AuthOauthPayloadSchema)
    .output(AuthAuthenticateResponseSchema),
  postBackup: oc
    .route({
      method: 'POST',
      path: '/backup',
      tags: ['backup'],
      summary:
        'Creates an archive with a system data snapshot that could be used to restore the system.',
      description:
        'Creates an archive with a system data snapshot that could be used to restore the system.\n**Access policy**: admin',
      successDescription: 'Success',
    })
    .input(BackupBackupPayloadSchema),
  getCustomTemplates: oc
    .route({
      method: 'GET',
      path: '/custom_templates',
      tags: ['custom_templates'],
      summary: 'List available custom templates',
      description: 'List available custom templates.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        type: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 2 | 3'),
            ).array(),
          ),
        ),
        'edge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PortainerCustomTemplateSchema).array()),
  getCustomTemplatesId: oc
    .route({
      method: 'GET',
      path: '/custom_templates/{id}',
      tags: ['custom_templates'],
      summary: 'Inspect a custom template',
      description: 'Retrieve details about a template.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerCustomTemplateSchema),
  putCustomTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/custom_templates/{id}',
      tags: ['custom_templates'],
      summary: 'Update a template',
      description: 'Update a template.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ComposeFilePathInRepository?': type('string').describe(
          'Path to the Stack file inside the Git repository',
        ),
        Description: type('string').describe('Description of the template'),
        'EdgeTemplate?': type('boolean').describe(
          'EdgeTemplate indicates if this template purpose for Edge Stack',
        ),
        FileContent: type('string').describe('Content of stack file'),
        'IsComposeFormat?': type('boolean').describe(
          'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
        ),
        'Logo?': type('string').describe("URL of the template's logo"),
        'Note?': type('string').describe(
          'A note that will be displayed in the UI. Supports HTML content',
        ),
        'Platform?': PortainerCustomTemplatePlatformSchema.describe(
          "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
        ),
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
        ),
        'RepositoryReferenceName?': type('string').describe(
          'Reference name of a Git repository hosting the Stack file',
        ),
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        ),
        Title: type('string').describe('Title of the template'),
        Type: PortainerStackTypeSchema.describe(
          'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
        ),
        'Variables?': type(PortainerCustomTemplateVariableDefinitionSchema)
          .array()
          .describe('Definitions of variables in the stack file'),
      }),
    )
    .output(PortainerCustomTemplateSchema),
  deleteCustomTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/custom_templates/{id}',
      tags: ['custom_templates'],
      summary: 'Remove a template',
      description: 'Remove a template.\n**Access policy**: authenticated',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getCustomTemplatesIdFile: oc
    .route({
      method: 'GET',
      path: '/custom_templates/{id}/file',
      tags: ['custom_templates'],
      summary: 'Get Template stack file content.',
      description:
        'Retrieve the content of the Stack file for the specified custom template\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomtemplatesFileResponseSchema),
  putCustomTemplatesIdGitFetch: oc
    .route({
      method: 'PUT',
      path: '/custom_templates/{id}/git_fetch',
      tags: ['custom_templates'],
      summary:
        "Fetch the latest config file content based on custom template's git repository configuration",
      description:
        'Retrieve details about a template created from git repository method.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomtemplatesFileResponseSchema),
  postCustomTemplatesCreateFile: oc
    .route({
      method: 'POST',
      path: '/custom_templates/create/file',
      tags: ['custom_templates'],
      summary: 'Create a custom template',
      description: 'Create a custom template.\n**Access policy**: authenticated',
    })
    .output(PortainerCustomTemplateSchema),
  postCustomTemplatesCreateRepository: oc
    .route({
      method: 'POST',
      path: '/custom_templates/create/repository',
      tags: ['custom_templates'],
      summary: 'Create a custom template',
      description: 'Create a custom template.\n**Access policy**: authenticated',
    })
    .input(CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema)
    .output(PortainerCustomTemplateSchema),
  postCustomTemplatesCreateString: oc
    .route({
      method: 'POST',
      path: '/custom_templates/create/string',
      tags: ['custom_templates'],
      summary: 'Create a custom template',
      description: 'Create a custom template.\n**Access policy**: authenticated',
    })
    .input(CustomtemplatesCustomTemplateFromFileContentPayloadSchema)
    .output(PortainerCustomTemplateSchema),
  getDockerEnvironmentIdContainersContainerIdGpus: oc
    .route({
      method: 'GET',
      path: '/docker/{environmentId}/containers/{containerId}/gpus',
      tags: ['docker'],
      summary: 'Fetch container gpus data',
      description: '**Access policy**:',
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        containerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ContainersContainerGpusResponseSchema),
  getDockerEnvironmentIdDashboard: oc
    .route({
      method: 'GET',
      path: '/docker/{environmentId}/dashboard',
      tags: ['docker'],
      summary: 'Get counters for the dashboard',
      description: '**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DockerDashboardResponseSchema),
  getDockerEnvironmentIdImages: oc
    .route({
      method: 'GET',
      path: '/docker/{environmentId}/images',
      tags: ['docker'],
      summary: 'Fetch images',
      description: '**Access policy**:',
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'withUsage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(ImagesImageResponseSchema).array()),
  getEdgeGroups: oc
    .route({
      method: 'GET',
      path: '/edge_groups',
      tags: ['edge_groups'],
      summary: 'list EdgeGroups',
      description: '**Access policy**: administrator',
      successDescription: 'EdgeGroups',
    })
    .output(type(EdgegroupsDecoratedEdgeGroupSchema).array()),
  postEdgeGroups: oc
    .route({
      method: 'POST',
      path: '/edge_groups',
      tags: ['edge_groups'],
      summary: 'Create an EdgeGroup',
      description: '**Access policy**: administrator',
    })
    .input(EdgegroupsEdgeGroupCreatePayloadSchema)
    .output(PortainerEdgeGroupSchema),
  getEdgeGroupsId: oc
    .route({
      method: 'GET',
      path: '/edge_groups/{id}',
      tags: ['edge_groups'],
      summary: 'Inspects an EdgeGroup',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerEdgeGroupSchema),
  putEdgeGroupsId: oc
    .route({
      method: 'PUT',
      path: '/edge_groups/{id}',
      tags: ['edge_groups'],
      summary: 'Updates an EdgeGroup',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Dynamic?': type('boolean'),
        'Endpoints?': type('number.integer[]'),
        'Name?': type('string'),
        'PartialMatch?': type('boolean'),
        'TagIDs?': type('number.integer[]'),
      }),
    )
    .output(PortainerEdgeGroupSchema),
  deleteEdgeGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/edge_groups/{id}',
      tags: ['edge_groups'],
      summary: 'Deletes an EdgeGroup',
      description: '**Access policy**: administrator',
      successStatus: 204,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getEdgeJobs: oc
    .route({
      method: 'GET',
      path: '/edge_jobs',
      tags: ['edge_jobs'],
      summary: 'Fetch EdgeJobs list',
      description: '**Access policy**: administrator',
    })
    .output(type(PortainerEdgeJobSchema).array()),
  getEdgeJobsId: oc
    .route({
      method: 'GET',
      path: '/edge_jobs/{id}',
      tags: ['edge_jobs'],
      summary: 'Inspect an EdgeJob',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerEdgeJobSchema),
  putEdgeJobsId: oc
    .route({
      method: 'PUT',
      path: '/edge_jobs/{id}',
      tags: ['edge_jobs'],
      summary: 'Update an EdgeJob',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'CronExpression?': type('string'),
        'EdgeGroups?': type('number.integer[]'),
        'Endpoints?': type('number.integer[]'),
        'FileContent?': type('string'),
        'Name?': type('string'),
        'Recurring?': type('boolean'),
      }),
    )
    .output(PortainerEdgeJobSchema),
  deleteEdgeJobsId: oc
    .route({
      method: 'DELETE',
      path: '/edge_jobs/{id}',
      tags: ['edge_jobs'],
      summary: 'Delete an EdgeJob',
      description: '**Access policy**: administrator',
      successStatus: 204,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getEdgeJobsIdFile: oc
    .route({
      method: 'GET',
      path: '/edge_jobs/{id}/file',
      tags: ['edge_jobs'],
      summary: 'Fetch a file of an EdgeJob',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EdgejobsEdgeJobFileResponseSchema),
  getEdgeJobsIdTasks: oc
    .route({
      method: 'GET',
      path: '/edge_jobs/{id}/tasks',
      tags: ['edge_jobs'],
      summary: 'Fetch the list of tasks on an EdgeJob',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(EdgejobsTaskContainerSchema).array()),
  getEdgeJobsIdTasksTaskIDLogs: oc
    .route({
      method: 'GET',
      path: '/edge_jobs/{id}/tasks/{taskID}/logs',
      tags: ['edge_jobs'],
      summary: 'Fetch the log for a specifc task on an EdgeJob',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        taskID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EdgejobsFileResponseSchema),
  postEdgeJobsIdTasksTaskIDLogs: oc
    .route({
      method: 'POST',
      path: '/edge_jobs/{id}/tasks/{taskID}/logs',
      tags: ['edge_jobs'],
      summary: 'Collect the log for a specifc task on an EdgeJob',
      description: '**Access policy**: administrator',
      successStatus: 204,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        taskID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  deleteEdgeJobsIdTasksTaskIDLogs: oc
    .route({
      method: 'DELETE',
      path: '/edge_jobs/{id}/tasks/{taskID}/logs',
      tags: ['edge_jobs'],
      summary: 'Clear the log for a specifc task on an EdgeJob',
      description: '**Access policy**: administrator',
      successStatus: 204,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        taskID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postEdgeJobsCreateFile: oc
    .route({
      method: 'POST',
      path: '/edge_jobs/create/file',
      tags: ['edge_jobs'],
      summary: 'Create an EdgeJob from a file',
      description: '**Access policy**: administrator',
    })
    .output(PortainerEdgeGroupSchema),
  postEdgeJobsCreateString: oc
    .route({
      method: 'POST',
      path: '/edge_jobs/create/string',
      tags: ['edge_jobs'],
      summary: 'Create an EdgeJob from a text',
      description: '**Access policy**: administrator',
    })
    .input(EdgejobsEdgeJobCreateFromFileContentPayloadSchema)
    .output(PortainerEdgeGroupSchema),
  getEdgeStacks: oc
    .route({
      method: 'GET',
      path: '/edge_stacks',
      tags: ['edge_stacks'],
      summary: 'Fetches the list of EdgeStacks',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        'summarizeStatuses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PortainerEdgeStackSchema).array()),
  getEdgeStacksId: oc
    .route({
      method: 'GET',
      path: '/edge_stacks/{id}',
      tags: ['edge_stacks'],
      summary: 'Inspect an EdgeStack',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerEdgeStackSchema),
  putEdgeStacksId: oc
    .route({
      method: 'PUT',
      path: '/edge_stacks/{id}',
      tags: ['edge_stacks'],
      summary: 'Update an EdgeStack',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema,
        'EdgeGroups?': type('number.integer[]'),
        'StackFileContent?': type('string'),
        'UpdateVersion?': type('boolean'),
        'UseManifestNamespaces?': type('boolean').describe(
          "Uses the manifest's namespaces instead of the default one",
        ),
      }),
    )
    .output(PortainerEdgeStackSchema),
  deleteEdgeStacksId: oc
    .route({
      method: 'DELETE',
      path: '/edge_stacks/{id}',
      tags: ['edge_stacks'],
      summary: 'Delete an EdgeStack',
      description: '**Access policy**: administrator',
      successStatus: 204,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getEdgeStacksIdFile: oc
    .route({
      method: 'GET',
      path: '/edge_stacks/{id}/file',
      tags: ['edge_stacks'],
      summary: 'Fetches the stack file for an EdgeStack',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EdgestacksStackFileResponseSchema),
  putEdgeStacksIdStatus: oc
    .route({
      method: 'PUT',
      path: '/edge_stacks/{id}/status',
      tags: ['edge_stacks'],
      summary: 'Update an EdgeStack status',
      description: 'Authorized only if the request is done by an Edge Environment(Endpoint)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'EndpointID?': type('number.integer'),
        'Error?': type('string'),
        'Status?': PortainerEdgeStackStatusTypeSchema,
        'Time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Version?': type('number.integer'),
      }),
    )
    .output(PortainerEdgeStackSchema),
  postEdgeStacksCreateFile: oc
    .route({
      method: 'POST',
      path: '/edge_stacks/create/file',
      tags: ['edge_stacks'],
      summary: 'Create an EdgeStack from file',
      description: '**Access policy**: administrator',
    })
    .input(type({ 'dryrun?': type('string') }))
    .output(PortainerEdgeStackSchema),
  postEdgeStacksCreateRepository: oc
    .route({
      method: 'POST',
      path: '/edge_stacks/create/repository',
      tags: ['edge_stacks'],
      summary: 'Create an EdgeStack from a git repository',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        'dryrun?': type('string'),
        'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema.describe(
          "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
        ),
        EdgeGroups: type('number.integer[]').describe('List of identifiers of EdgeGroups'),
        'FilePathInRepository?': type('string').describe(
          'Path to the Stack file inside the Git repository',
        ),
        Name: type('string').describe(
          'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
        ),
        'Registries?': type('number.integer[]').describe(
          'List of Registries to use for this stack',
        ),
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: Use SourceID instead. Password used in basic authentication.',
        ),
        'RepositoryReferenceName?': type('string').describe(
          'Reference name of a Git repository hosting the Stack file',
        ),
        'RepositoryURL?': type('string').describe(
          'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: Use SourceID instead. Username used in basic authentication.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        ),
        'UseManifestNamespaces?': type('boolean').describe(
          "Uses the manifest's namespaces instead of the default one",
        ),
      }),
    )
    .output(PortainerEdgeStackSchema),
  postEdgeStacksCreateString: oc
    .route({
      method: 'POST',
      path: '/edge_stacks/create/string',
      tags: ['edge_stacks'],
      summary: 'Create an EdgeStack from a text',
      description: '**Access policy**: administrator',
    })
    .input(
      type({
        'dryrun?': type('string'),
        'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema.describe(
          "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
        ),
        'EdgeGroups?': type('number.integer[]').describe('List of identifiers of EdgeGroups'),
        Name: type('string').describe(
          'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
        ),
        'Registries?': type('number.integer[]').describe(
          'List of Registries to use for this stack',
        ),
        StackFileContent: type('string').describe('Content of the Stack file'),
        'UseManifestNamespaces?': type('boolean').describe(
          "Uses the manifest's namespaces instead of the default one",
        ),
      }),
    )
    .output(PortainerEdgeStackSchema),
  getEndpointGroups: oc
    .route({
      method: 'GET',
      path: '/endpoint_groups',
      tags: ['endpoint_groups'],
      summary: 'List Environment(Endpoint) groups',
      description:
        'List all environment(endpoint) groups based on the current user authorizations. Will\nreturn all environment(endpoint) groups if using an administrator account otherwise it will\nonly return authorized environment(endpoint) groups.\n**Access policy**: restricted',
      successDescription: 'Environment(Endpoint) group',
    })
    .input(
      type({
        'size?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(EndpointgroupsEndpointGroupResponseSchema).array()),
  postEndpointGroups: oc
    .route({
      method: 'POST',
      path: '/endpoint_groups',
      tags: ['endpoint_groups'],
      summary: 'Create an Environment(Endpoint) Group',
      description: 'Create a new environment(endpoint) group.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(EndpointgroupsEndpointGroupCreatePayloadSchema)
    .output(PortainerEndpointGroupSchema),
  getEndpointGroupsId: oc
    .route({
      method: 'GET',
      path: '/endpoint_groups/{id}',
      tags: ['endpoint_groups'],
      summary: 'Inspect an Environment(Endpoint) group',
      description:
        'Retrieve details abont an environment(endpoint) group.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(EndpointgroupsEndpointGroupResponseSchema),
  putEndpointGroupsId: oc
    .route({
      method: 'PUT',
      path: '/endpoint_groups/{id}',
      tags: ['endpoint_groups'],
      summary: 'Update an environment(endpoint) group',
      description: 'Update an environment(endpoint) group.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AssociatedEndpoints?': type('number.integer[]').describe(
          'List of environment(endpoint) identifiers that will be part of this group',
        ),
        'Description?': type('string').describe('Environment(Endpoint) group description'),
        'Name?': type('string').describe('Environment(Endpoint) group name'),
        'TagIDs?': type('number.integer[]').describe(
          'List of tag identifiers associated to the environment(endpoint) group',
        ),
        'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
        'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
      }),
    )
    .output(PortainerEndpointGroupSchema),
  deleteEndpointGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/endpoint_groups/{id}',
      tags: ['endpoint_groups'],
      summary: 'Remove an environment(endpoint) group',
      description: 'Remove an environment(endpoint) group.\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  putEndpointGroupsIdEndpointsEndpointId: oc
    .route({
      method: 'PUT',
      path: '/endpoint_groups/{id}/endpoints/{endpointId}',
      tags: ['endpoint_groups'],
      summary: 'Add an environment(endpoint) to an environment(endpoint) group',
      description:
        'Add an environment(endpoint) to an environment(endpoint) group\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  deleteEndpointGroupsIdEndpointsEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/endpoint_groups/{id}/endpoints/{endpointId}',
      tags: ['endpoint_groups'],
      summary: 'Removes environment(endpoint) from an environment(endpoint) group',
      description: '**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getEndpoints: oc
    .route({
      method: 'GET',
      path: '/endpoints',
      tags: ['endpoints'],
      summary: 'List environments(endpoints)',
      description:
        'List all environments(endpoints) based on the current user authorizations. Will\nreturn all environments(endpoints) if using an administrator or team leader account otherwise it will\nonly return authorized environments(endpoints).\n**Access policy**: restricted',
      successDescription: 'Endpoints',
    })
    .input(
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type(
          "'Name' | 'Group' | 'Status' | 'LastCheckIn' | 'EdgeID' | 'PlatformType' | 'Health' | 'Id'",
        ),
        'order?': type('string'),
        'search?': type('string'),
        'groupIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
        'status?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
        'types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7'),
            ).array(),
          ),
        ),
        'platformTypes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('0 | 1 | 2 | 3 | 4'),
            ).array(),
          ),
        ),
        'outdated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeGroupIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
        'tagIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
        'tagsPartialMatch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'endpointIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
        'excludeIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
        'agentVersions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'edgeAsync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'edgeDeviceUntrusted?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'edgeCheckInPassedSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'excludeSnapshots?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'edgeStackId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'edgeStackStatus?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13)),
        'edgeGroupIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
        'excludeEdgeGroupIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
      }),
    )
    .output(type(PortainerEndpointSchema).array()),
  postEndpoints: oc
    .route({
      method: 'POST',
      path: '/endpoints',
      tags: ['endpoints'],
      summary: 'Create a new environment(endpoint)',
      description:
        'Create a new environment(endpoint) that will be used to manage an environment(endpoint).\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .output(PortainerEndpointSchema),
  deleteEndpoints: oc
    .route({
      method: 'DELETE',
      path: '/endpoints',
      tags: ['endpoints'],
      summary: 'Remove multiple environments',
      description:
        'Deprecated: use the `POST` endpoint instead.\nRemove multiple environments and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Environment(s) successfully deleted.',
    })
    .input(EndpointsEndpointDeleteBatchPayloadSchema),
  getEndpointsId: oc
    .route({
      method: 'GET',
      path: '/endpoints/{id}',
      tags: ['endpoints'],
      summary: 'Inspect an environment(endpoint)',
      description:
        'Retrieve details about an environment(endpoint).\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'excludeSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PortainerEndpointSchema),
  putEndpointsId: oc
    .route({
      method: 'PUT',
      path: '/endpoints/{id}',
      tags: ['endpoints'],
      summary: 'Update an environment(endpoint)',
      description: 'Update an environment(endpoint).\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AzureApplicationID?': type('string').describe('Azure application ID'),
        'AzureAuthenticationKey?': type('string').describe('Azure authentication key'),
        'AzureTenantID?': type('string').describe('Azure tenant ID'),
        'EdgeCheckinInterval?': type('number.integer').describe(
          'The check in interval for edge agent (in seconds)',
        ),
        'Gpus?': type(PortainerPairSchema).array().describe('GPUs information'),
        'GroupID?': type('number.integer').describe('Group identifier'),
        'Kubernetes?': PortainerKubernetesDataSchema.describe('Associated Kubernetes data'),
        'Name?': type('string').describe(
          'Name that will be used to identify this environment(endpoint)',
        ),
        'PublicURL?': type('string').describe(
          'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
        ),
        'Status?': type('number.integer').describe(
          'The status of the environment(endpoint) (1 - up, 2 - down)',
        ),
        'TLS?': type('boolean').describe(
          'Require TLS to connect against this environment(endpoint)',
        ),
        'TLSSkipClientVerify?': type('boolean').describe('Skip client verification when using TLS'),
        'TLSSkipVerify?': type('boolean').describe('Skip server verification when using TLS'),
        'TagIDs?': type('number.integer[]').describe(
          'List of tag identifiers to which this environment(endpoint) is associated',
        ),
        'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
        'URL?': type('string').describe('URL or IP address of a Docker host'),
        'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
      }),
    )
    .output(PortainerEndpointSchema),
  deleteEndpointsId: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/{id}',
      tags: ['endpoints'],
      summary: 'Remove an environment',
      description:
        'Remove the environment associated to the specified identifier and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
      successStatus: 204,
      successDescription: 'Environment successfully deleted.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  putEndpointsIdAssociation: oc
    .route({
      method: 'PUT',
      path: '/endpoints/{id}/association',
      tags: ['endpoints'],
      summary: 'De-association an edge environment(endpoint)',
      description:
        'De-association an edge environment(endpoint).\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postEndpointsIdDockerV2BrowsePut: oc
    .route({
      method: 'POST',
      path: '/endpoints/{id}/docker/v2/browse/put',
      tags: ['endpoints'],
      summary:
        'Upload a file under a specific path on the file system of an environment (endpoint)',
      description:
        'Use this environment(endpoint) to upload TLS files.\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'volumeID?': type('string'),
      }),
    ),
  getEndpointsIdDockerhubRegistryId: oc
    .route({
      method: 'GET',
      path: '/endpoints/{id}/dockerhub/{registryId}',
      tags: ['endpoints'],
      summary: 'fetch docker pull limits',
      description:
        'get docker pull limits for a docker hub registry in the environment\n**Access policy**:',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        registryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EndpointsDockerhubStatusResponseSchema),
  postEndpointsIdEdgeJobsJobIDLogs: oc
    .route({
      method: 'POST',
      path: '/endpoints/{id}/edge/jobs/{jobID}/logs',
      tags: ['edge_agent'],
      summary: 'Update the logs collected from an Edge Job',
      description: '**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        jobID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getEndpointsIdEdgeStacksStackId: oc
    .route({
      method: 'GET',
      path: '/endpoints/{id}/edge/stacks/{stackId}',
      tags: ['edge_agent', 'edge_stacks'],
      summary: 'Inspect an Edge Stack for an Environment',
      description: '**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        stackId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EdgeStackPayloadSchema),
  getEndpointsIdEdgeStatus: oc
    .route({
      method: 'GET',
      path: '/endpoints/{id}/edge/status',
      tags: ['edge_agent'],
      summary: 'Get environment status',
      description:
        'Endpoint for edge agent to check status of environment\n**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  putEndpointsIdForceupdateservice: oc
    .route({
      method: 'PUT',
      path: '/endpoints/{id}/forceupdateservice',
      tags: ['endpoints'],
      summary: 'force update a docker service',
      description: 'force update a docker service\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PullImage?': type('boolean').describe('PullImage if true will pull the image'),
        'ServiceID?': type('string').describe('ServiceId to update'),
      }),
    )
    .output(SwarmServiceUpdateResponseSchema),
  getEndpointsIdKubernetesHelm: oc
    .route({
      method: 'GET',
      path: '/endpoints/{id}/kubernetes/helm',
      tags: ['helm'],
      summary: 'List Helm Releases',
      description: '**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'namespace?': type('string'),
        'filter?': type('string'),
        'selector?': type('string'),
      }),
    )
    .output(type(ReleaseReleaseElementSchema).array()),
  postEndpointsIdKubernetesHelm: oc
    .route({
      method: 'POST',
      path: '/endpoints/{id}/kubernetes/helm',
      tags: ['helm'],
      summary: 'Install Helm Chart',
      description: '**Access policy**: authenticated',
      successStatus: 201,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'atomic?': type('boolean'),
        'chart?': type('string'),
        'name?': type('string'),
        'namespace?': type('string'),
        'repo?': type('string'),
        'values?': type('string'),
        'version?': type('string'),
      }),
    )
    .output(ReleaseReleaseSchema),
  getEndpointsIdKubernetesHelmRelease: oc
    .route({
      method: 'GET',
      path: '/endpoints/{id}/kubernetes/helm/{release}',
      tags: ['helm'],
      summary: 'Get a helm release',
      description:
        'Get details of a helm release by release name\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        release: type('string'),
        'namespace?': type('string'),
        'showResources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'revision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ReleaseReleaseSchema),
  deleteEndpointsIdKubernetesHelmRelease: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/{id}/kubernetes/helm/{release}',
      tags: ['helm'],
      summary: 'Delete Helm Release',
      description: '**Access policy**: authenticated',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        release: type('string'),
        'namespace?': type('string'),
      }),
    ),
  getEndpointsIdKubernetesHelmReleaseHistory: oc
    .route({
      method: 'GET',
      path: '/endpoints/{id}/kubernetes/helm/{release}/history',
      tags: ['helm'],
      summary: 'Get a historical list of releases',
      description:
        'Get a historical list of releases by release name\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        release: type('string'),
        'namespace?': type('string'),
      }),
    )
    .output(type(ReleaseReleaseSchema).array()),
  postEndpointsIdKubernetesHelmReleaseRollback: oc
    .route({
      method: 'POST',
      path: '/endpoints/{id}/kubernetes/helm/{release}/rollback',
      tags: ['helm'],
      summary: 'Rollback a helm release',
      description:
        'Rollback a helm release to a previous revision\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        release: type('string'),
        'namespace?': type('string'),
        'revision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'waitForJobs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ReleaseReleaseSchema),
  getEndpointsIdRegistries: oc
    .route({
      method: 'GET',
      path: '/endpoints/{id}/registries',
      tags: ['endpoints'],
      summary: 'List Registries on environment',
      description:
        'List all registries based on the current user authorizations in current environment.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'namespace?': type('string'),
      }),
    )
    .output(type(PortainerRegistrySchema).array()),
  putEndpointsIdRegistriesRegistryId: oc
    .route({
      method: 'PUT',
      path: '/endpoints/{id}/registries/{registryId}',
      tags: ['endpoints'],
      summary: 'update registry access for environment',
      description: '**Access policy**: authenticated',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        registryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Namespaces?': type('string[]'),
        'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
        'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
      }),
    ),
  putEndpointsIdSettings: oc
    .route({
      method: 'PUT',
      path: '/endpoints/{id}/settings',
      tags: ['endpoints'],
      summary: 'Update settings for an environment(endpoint)',
      description:
        'Update settings for an environment(endpoint).\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allowBindMountsForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use bind mounts when creating containers',
        ),
        'allowContainerCapabilitiesForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use container capabilities',
        ),
        'allowDeviceMappingForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use device mapping',
        ),
        'allowHostNamespaceForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use the host pid',
        ),
        'allowPrivilegedModeForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use privileged mode when creating containers',
        ),
        'allowSecurityOptForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use security-opt settings',
        ),
        'allowStackManagementForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to manage stacks',
        ),
        'allowSysctlSettingForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use sysctl settings',
        ),
        'allowVolumeBrowserForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to browse volumes',
        ),
        'enableGPUManagement?': type('boolean'),
        'enableHostManagementFeatures?': type('boolean').describe(
          'Whether host management features are enabled',
        ),
        'gpus?': type(PortainerPairSchema).array(),
      }),
    )
    .output(PortainerEndpointSchema),
  postEndpointsIdSnapshot: oc
    .route({
      method: 'POST',
      path: '/endpoints/{id}/snapshot',
      tags: ['endpoints'],
      summary: 'Snapshots an environment(endpoint)',
      description: 'Snapshots an environment(endpoint)\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postEndpointsDelete: oc
    .route({
      method: 'POST',
      path: '/endpoints/delete',
      tags: ['endpoints'],
      summary: 'Remove multiple environments',
      description:
        'Remove multiple environments and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
      successStatus: 204,
      successDescription: 'Environment(s) successfully deleted.',
    })
    .input(EndpointsEndpointDeleteBatchPayloadSchema),
  postEndpointsGlobalKey: oc.route({
    method: 'POST',
    path: '/endpoints/global-key',
    tags: ['endpoints'],
    summary: 'Create or retrieve the endpoint for an EdgeID',
    successDescription: 'Success',
  }),
  putEndpointsRelations: oc
    .route({
      method: 'PUT',
      path: '/endpoints/relations',
      tags: ['endpoints'],
      summary: 'Update relations for a list of environments',
      description:
        'Update relations for a list of environments\nEdge groups, tags and environment group can be updated.\n\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(EndpointsEndpointUpdateRelationsPayloadSchema),
  postEndpointsSnapshot: oc.route({
    method: 'POST',
    path: '/endpoints/snapshot',
    tags: ['endpoints'],
    summary: 'Snapshot all environments(endpoints)',
    description: 'Snapshot all environments(endpoints)\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  }),
  getEndpointsSummary: oc
    .route({
      method: 'GET',
      path: '/endpoints/summary',
      tags: ['endpoints'],
      summary: 'Get environment summary counts',
      description:
        'Returns counts of environments by status (up, down) and ungrouped environments (unassigned), plus breakdowns by group, type, and health.\n**Access policy**: restricted',
      successDescription: 'Environment summary counts',
    })
    .output(EndpointsEnvironmentSummaryCountsResponseSchema),
  postGitopsRepoFilePreview: oc
    .route({
      method: 'POST',
      path: '/gitops/repo/file/preview',
      tags: ['gitops'],
      summary: 'preview the content of target file in the git repository',
      description:
        'Retrieve the compose file content based on git repository configuration\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(GitopsRepositoryFilePreviewPayloadSchema)
    .output(GitopsFileResponseSchema),
  getGitopsSources: oc
    .route({
      method: 'GET',
      path: '/gitops/sources',
      tags: ['gitops'],
      summary: 'List all GitOps sources',
      description:
        'Returns a deduplicated list of git repositories used across all GitOps workflows.\n**Access policy**: authenticated',
    })
    .input(
      type({
        'search?': type('string'),
        'sort?': type('string'),
        'order?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('string'),
        'type?': type("'git' | 'helm' | 'oci'"),
      }),
    )
    .output(type(SourcesSourceSchema).array()),
  getGitopsSourcesId: oc
    .route({
      method: 'GET',
      path: '/gitops/sources/{id}',
      tags: ['gitops'],
      summary: 'Get a GitOps source by ID',
      description:
        'Returns a single GitOps source with its connection settings and access rules.\n**Access policy**: authenticated',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SourcesSourceDetailSchema),
  putGitopsSourcesId: oc
    .route({
      method: 'PUT',
      path: '/gitops/sources/{id}',
      tags: ['gitops'],
      summary: 'Update a Git source',
      description:
        'Updates an existing GitOps source backed by a Git repository.\n**Access policy**: authenticated',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'authentication?': SourcesGitAuthenticationUpdatePayloadSchema,
        'interval?': type('string'),
        'name?': type('string'),
        'tlsSkipVerify?': type('boolean'),
        'url?': type('string'),
      }),
    )
    .output(PortainerSourceSchema),
  deleteGitopsSourcesId: oc
    .route({
      method: 'DELETE',
      path: '/gitops/sources/{id}',
      tags: ['gitops'],
      summary: 'Delete a source',
      description:
        'Deletes an existing GitOps source. Returns 409 if the source is referenced by any workflow or custom template.\n**Access policy**: authenticated',
      successStatus: 204,
      successDescription: 'Source deleted',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  putGitopsSourcesIdAccess: oc
    .route({
      method: 'PUT',
      path: '/gitops/sources/{id}/access',
      tags: ['gitops'],
      summary: "Update a GitOps source's access control",
      description:
        'Updates the access control settings for an existing GitOps source.\n**Access policy**: administrator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'public?': type('boolean'),
        'teams?': type('number.integer[]'),
        'users?': type('number.integer[]'),
      }),
    )
    .output(PortainerSourceSchema),
  postGitopsSourcesIdTest: oc
    .route({
      method: 'POST',
      path: '/gitops/sources/{id}/test',
      tags: ['gitops'],
      summary: 'Test the connection of a stored source',
      description:
        'Tests connectivity for a GitOps source, applying optional overrides to the stored configuration.\nThe test ignores the name and interval fields. To send any other field, the user must be the owner of the source or an administrator. Other users can only test the stored settings.\n**Access policy**: authenticated',
      successDescription: 'Connection test result',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'authentication?': SourcesGitAuthenticationUpdatePayloadSchema,
        'interval?': type('string'),
        'name?': type('string'),
        'tlsSkipVerify?': type('boolean'),
        'url?': type('string'),
      }),
    )
    .output(SourcesConnectionTestResultSchema),
  getGitopsSourcesIdWorkflows: oc
    .route({
      method: 'GET',
      path: '/gitops/sources/{id}/workflows',
      tags: ['gitops'],
      summary: 'List the workflows using a GitOps source',
      description:
        'Returns the workflows (stacks or edge stacks) currently deployed from this source.\n**Access policy**: authenticated',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(SourcesWorkflowSchema).array()),
  postGitopsSourcesGit: oc
    .route({
      method: 'POST',
      path: '/gitops/sources/git',
      tags: ['gitops'],
      summary: 'Create a Git source',
      description:
        'Creates a new GitOps source backed by a Git repository.\n**Access policy**: authenticated',
      successStatus: 201,
    })
    .input(SourcesGitSourceCreatePayloadSchema)
    .output(PortainerSourceSchema),
  getGitopsSourcesSummary: oc
    .route({
      method: 'GET',
      path: '/gitops/sources/summary',
      tags: ['gitops'],
      summary: 'Summarize GitOps source status counts',
      description: 'Returns a count of sources per status.\n**Access policy**: authenticated',
    })
    .output(WorkflowsStatusSummarySchema),
  postGitopsSourcesTest: oc
    .route({
      method: 'POST',
      path: '/gitops/sources/test',
      tags: ['gitops'],
      summary: 'Test a Git source connection',
      description:
        'Tests connectivity for Git connection details that have not been persisted yet.\n**Access policy**: authenticated',
      successDescription: 'Connection test result',
    })
    .input(SourcesGitSourceCreatePayloadSchema)
    .output(SourcesConnectionTestResultSchema),
  getGitopsWorkflows: oc
    .route({
      method: 'GET',
      path: '/gitops/workflows',
      tags: ['gitops'],
      summary: 'List all GitOps workflows',
      description:
        'Returns a list of GitOps workflows, each with its aggregated status and the artifacts it contains.\n**Access policy**: authenticated',
    })
    .input(
      type({
        'search?': type('string'),
        'sort?': type("'name' | 'status' | 'creationDate' | 'lastSyncDate'"),
        'order?': type("'asc' | 'desc'"),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'endpointIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
        'status?': type("'healthy' | 'syncing' | 'error' | 'paused' | 'unknown'"),
        'type?': type("'stack'"),
        'platform?': type("'dockerStandalone' | 'dockerSwarm' | 'kubernetes'"),
      }),
    )
    .output(type(WorkflowsWorkflowSchema).array()),
  getGitopsWorkflowsId: oc
    .route({
      method: 'GET',
      path: '/gitops/workflows/{id}',
      tags: ['gitops'],
      summary: 'Get a GitOps workflow by ID',
      description:
        'Returns the detail view of a single GitOps workflow, with one entry per backing\nstack or edge stack artifact.\n**Access policy**: authenticated',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WorkflowsWorkflowSchema),
  getGitopsWorkflowsSummary: oc
    .route({
      method: 'GET',
      path: '/gitops/workflows/summary',
      tags: ['gitops'],
      summary: 'Summarize GitOps workflow status counts',
      description:
        'Returns a count of workflows per status across all environments.\n**Access policy**: authenticated',
    })
    .output(WorkflowsStatusSummarySchema),
  getKubernetesIdApplications: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/applications',
      tags: ['kubernetes'],
      summary:
        'Get a list of applications across all namespaces in the cluster. If the nodeName is provided, it will return the applications running on that node.',
      description:
        'Get a list of applications across all namespaces in the cluster. If the nodeName is provided, it will return the applications running on that node.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        nodeName: type('string'),
      }),
    )
    .output(type(KubernetesK8sApplicationSchema).array()),
  getKubernetesIdApplicationsCount: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/applications/count',
      tags: ['kubernetes'],
      summary: 'Get Applications count',
      description:
        'Get the count of Applications across all namespaces in the cluster. If the nodeName is provided, it will return the count of applications running on that node.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer')),
  postKubernetesIdClusterRoleBindingsDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/cluster_role_bindings/delete',
      tags: ['kubernetes'],
      summary: 'Delete cluster role bindings',
      description:
        'Delete the provided list of cluster role bindings.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postKubernetesIdClusterRolesDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/cluster_roles/delete',
      tags: ['kubernetes'],
      summary: 'Delete cluster roles',
      description:
        'Delete the provided list of cluster roles.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdClusterrolebindings: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/clusterrolebindings',
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes cluster role bindings',
      description:
        'Get a list of kubernetes cluster role bindings within the given environment at the cluster level.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sClusterRoleBindingSchema).array()),
  getKubernetesIdClusterroles: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/clusterroles',
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes cluster roles',
      description:
        'Get a list of kubernetes cluster roles within the given environment at the cluster level.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sClusterRoleSchema).array()),
  getKubernetesIdConfigmaps: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/configmaps',
      tags: ['kubernetes'],
      summary: 'Get a list of ConfigMaps',
      description:
        'Get a list of ConfigMaps across all namespaces in the cluster. For non-admin users, it will only return ConfigMaps based on the namespaces that they have access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        isUsed: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(KubernetesK8sConfigMapSchema).array()),
  getKubernetesIdConfigmapsCount: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/configmaps/count',
      tags: ['kubernetes'],
      summary: 'Get ConfigMaps count',
      description:
        'Get the count of ConfigMaps across all namespaces in the cluster. For non-admin users, it will only return the count of ConfigMaps based on the namespaces that they have access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer')),
  getKubernetesIdCronJobs: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/cron_jobs',
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes Cron Jobs',
      description:
        'Get a list of kubernetes Cron Jobs that the user has access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sCronJobSchema).array()),
  postKubernetesIdCronJobsDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/cron_jobs/delete',
      tags: ['kubernetes'],
      summary: 'Delete Cron Jobs',
      description: 'Delete the provided list of Cron Jobs.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdDashboard: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/dashboard',
      tags: ['kubernetes'],
      summary: 'Get the dashboard summary data',
      description:
        'Get the dashboard summary data which is simply a count of a range of different commonly used kubernetes resources.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sDashboardSchema).array()),
  getKubernetesIdDeployments: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/deployments',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes deployments',
      description:
        'Get the list of Kubernetes deployments across all namespaces the user can access.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'labelSelector?': type('string'),
        'fieldSelector?': type('string'),
      }),
    )
    .output(KubernetesKubernetesDeploymentListResponseSchema),
  getKubernetesIdDescribe: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/describe',
      tags: ['kubernetes'],
      summary: 'Get a description of a kubernetes resource',
      description:
        'Get a description of a kubernetes resource.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
        kind: type('string'),
        'namespace?': type('string'),
      }),
    )
    .output(KubernetesDescribeResourceResponseSchema),
  getKubernetesIdEvents: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/events',
      tags: ['kubernetes'],
      summary: 'Gets kubernetes events',
      description: 'Get events by query param resourceId\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resourceId?': type('string'),
      }),
    )
    .output(type(KubernetesK8sEventSchema).array()),
  getKubernetesIdIngressclasses: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/ingressclasses',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes ingress classes',
      description:
        'Get the list of Kubernetes ingress classes (cluster-scoped), as read\nmodels, distinct from the ingress controllers returned by /ingresscontrollers.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sIngressClassSchema).array()),
  getKubernetesIdIngresscontrollers: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/ingresscontrollers',
      tags: ['kubernetes'],
      summary: 'Get a list of ingress controllers',
      description:
        "Get a list of ingress controllers for the given environment. If the allowedOnly query parameter is set, only ingress controllers that are allowed by the environment's ingress configuration will be returned.\n**Access policy**: Authenticated user.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allowedOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(KubernetesK8sIngressControllerSchema).array()),
  putKubernetesIdIngresscontrollers: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/ingresscontrollers',
      tags: ['kubernetes'],
      summary: 'Update (block/unblock) ingress controllers',
      description:
        'Update (block/unblock) ingress controllers for the provided environment.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdIngresses: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/ingresses',
      tags: ['kubernetes'],
      summary: 'Get kubernetes ingresses at the cluster level',
      description:
        'Get kubernetes ingresses at the cluster level for the provided environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'withServices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(KubernetesK8sIngressInfoSchema).array()),
  getKubernetesIdIngressesCount: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/ingresses/count',
      tags: ['kubernetes'],
      summary: 'Get Ingresses count',
      description:
        'Get the number of kubernetes ingresses within the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer')),
  postKubernetesIdIngressesDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/ingresses/delete',
      tags: ['kubernetes'],
      summary: 'Delete one or more Ingresses',
      description:
        'Delete one or more Ingresses in the provided environment.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdJobs: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/jobs',
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes Jobs',
      description:
        'Get a list of kubernetes Jobs that the user has access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includeCronJobChildren?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(KubernetesK8sJobSchema).array()),
  postKubernetesIdJobsDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/jobs/delete',
      tags: ['kubernetes'],
      summary: 'Delete Jobs',
      description: 'Delete the provided list of Jobs.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postKubernetesIdManifestsDryRun: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/manifests/dry_run',
      tags: ['kubernetes'],
      summary: 'Validate Kubernetes manifests without applying them',
      description:
        'Validate Kubernetes manifests against the cluster with a server-side dry-run apply, without persisting anything.\nEach resource is reported on its own, so a rejected resource does not hide the outcome of the others.\nThe dry-run runs with the permissions of the requesting user, so it also surfaces missing permissions.\nA resource living in a namespace created by another manifest of the same request is reported as failed, because the dry-run never persists that namespace.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'manifests?': type('string[]').describe(
          'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
        ),
        'namespace?': type('string').describe(
          'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
        ),
      }),
    )
    .output(KubernetesManifestDryRunResponseSchema),
  getKubernetesIdMaxResourceLimits: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/max_resource_limits',
      tags: ['kubernetes'],
      summary: 'Get max CPU and memory limits of all nodes within k8s cluster',
      description:
        'Get max CPU and memory limits (unused resources) of all nodes within k8s cluster.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerK8sNodesLimitsSchema),
  getKubernetesIdMetricsApplicationsResources: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/metrics/applications_resources',
      tags: ['kubernetes'],
      summary: 'Get the total resource requests and limits of all applications',
      description:
        'Get the total CPU (cores) and memory (bytes) requests and limits of all applications across all namespaces.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        node: type('string'),
      }),
    )
    .output(KubernetesK8sApplicationResourceSchema),
  getKubernetesIdMetricsNodes: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/metrics/nodes',
      tags: ['kubernetes'],
      summary: 'Get a list of nodes with their live metrics',
      description:
        'Get a list of metrics associated with all nodes of a cluster.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(V1beta1NodeMetricsListSchema),
  getKubernetesIdMetricsNodesName: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/metrics/nodes/{name}',
      tags: ['kubernetes'],
      summary: 'Get live metrics for a node',
      description:
        'Get live metrics for the specified node.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
      }),
    )
    .output(V1beta1NodeMetricsSchema),
  getKubernetesIdMetricsPodsNamespaceName: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/metrics/pods/{namespace}/{name}',
      tags: ['kubernetes'],
      summary: 'Get live metrics for a pod',
      description:
        'Get live metrics for the specified pod.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
      }),
    )
    .output(V1beta1PodMetricsSchema),
  getKubernetesIdMetricsPodsNamespaceNamespace: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/metrics/pods/namespace/{namespace}',
      tags: ['kubernetes'],
      summary: 'Get a list of pods with their live metrics',
      description:
        'Get a list of pods with their live metrics for the specified namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
      }),
    )
    .output(V1beta1PodMetricsListSchema),
  getKubernetesIdNamespaces: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces',
      tags: ['kubernetes'],
      summary: 'Get a list of namespaces',
      description:
        'Get a list of all namespaces within the given environment based on the user role and permissions. If the user is an admin, they can access all namespaces. If the user is not an admin, they can only access namespaces that they have access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'withResourceQuota?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'withUnhealthyEvents?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(PortainerK8sNamespaceInfoSchema).array()),
  postKubernetesIdNamespaces: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/namespaces',
      tags: ['kubernetes'],
      summary: 'Create a namespace',
      description:
        'Create a namespace within the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Annotations?': type({ '[string]': 'string' }),
        'Name?': type('string'),
        'Owner?': type('string'),
        'ResourceQuota?': KubernetesK8sResourceQuotaSchema,
      }),
    )
    .output(KubernetesKubernetesCreateNamespaceResponseSchema),
  putKubernetesIdNamespaces: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces',
      tags: ['kubernetes'],
      summary: 'Update a namespace',
      description:
        'Update a namespace within the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'Annotations?': type({ '[string]': 'string' }),
        'Name?': type('string'),
        'Owner?': type('string'),
        'ResourceQuota?': KubernetesK8sResourceQuotaSchema,
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema),
  deleteKubernetesIdNamespaces: oc
    .route({
      method: 'DELETE',
      path: '/kubernetes/{id}/namespaces',
      tags: ['kubernetes'],
      summary: 'Delete kubernetes namespaces',
      description:
        'Delete one or more kubernetes namespaces within the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdNamespacesNamespace: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}',
      tags: ['kubernetes'],
      summary: 'Get namespace details',
      description:
        'Get namespace details for the provided namespace within the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'withResourceQuota?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema),
  putKubernetesIdNamespacesNamespace: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}',
      tags: ['kubernetes'],
      summary: 'Update a namespace',
      description:
        'Update a namespace within the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'Annotations?': type({ '[string]': 'string' }),
        'Name?': type('string'),
        'Owner?': type('string'),
        'ResourceQuota?': KubernetesK8sResourceQuotaSchema,
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema),
  postKubernetesIdNamespacesNamespaceConfigmaps: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/namespaces/{namespace}/configmaps',
      tags: ['kubernetes'],
      summary: 'Create a ConfigMap',
      description:
        "Create a ConfigMap in the given namespace. The response carries the\ncreated ConfigMap's metadata only, not its data.\n**Access policy**: Authenticated user.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'Annotations?': type({ '[string]': 'string' }),
        'Data?': type({ '[string]': 'string' }),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': type('string'),
      }),
    )
    .output(KubernetesK8sConfigMapSchema),
  getKubernetesIdNamespacesNamespaceConfigmapsConfigmap: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
      tags: ['kubernetes'],
      summary: 'Get a ConfigMap',
      description:
        'Get a ConfigMap by name for a given namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        configmap: type('string'),
      }),
    )
    .output(KubernetesK8sConfigMapSchema),
  putKubernetesIdNamespacesNamespaceConfigmapsConfigmap: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
      tags: ['kubernetes'],
      summary: 'Update a ConfigMap',
      description:
        "Update a ConfigMap in the given namespace. A nil field leaves the live\nvalue untouched, so an empty map clears it, and binary data is preserved.\nThe response carries the updated ConfigMap's metadata only.\n**Access policy**: Authenticated user.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        configmap: type('string'),
        'Annotations?': type({ '[string]': 'string' }),
        'Data?': type({ '[string]': 'string' }),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': type('string'),
      }),
    )
    .output(KubernetesK8sConfigMapSchema),
  deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap: oc
    .route({
      method: 'DELETE',
      path: '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
      tags: ['kubernetes'],
      summary: 'Delete a ConfigMap',
      description:
        'Delete a ConfigMap in the given namespace.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        configmap: type('string'),
      }),
    ),
  getKubernetesIdNamespacesNamespaceDeployments: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/deployments',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes deployments within a namespace',
      description:
        'Get the list of Kubernetes deployments in the given namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'labelSelector?': type('string'),
        'fieldSelector?': type('string'),
      }),
    )
    .output(KubernetesKubernetesDeploymentListResponseSchema),
  postKubernetesIdNamespacesNamespaceDeployments: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/namespaces/{namespace}/deployments',
      tags: ['kubernetes'],
      summary: 'Create a Kubernetes deployment',
      description:
        'Create a deployment in the given namespace. The namespace comes from the\nroute, and the payload models the fields the deployment forms drive.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'annotations?': type({ '[string]': 'string' }),
        'labels?': type({ '[string]': 'string' }),
        'name?': type('string'),
        'pod?': KubernetesK8sPodTemplateSchema,
        'replicas?': type('number.integer'),
        'selector?': type({ '[string]': 'string' }).describe(
          'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
        ),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema),
  getKubernetesIdNamespacesNamespaceDeploymentsName: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
      tags: ['kubernetes'],
      summary: 'Get a Kubernetes deployment',
      description:
        'Get a Kubernetes deployment in the given namespace. The response is\ntrimmed of server-managed and heavy fields (managed fields,\nlast-applied-config annotation) while preserving the full pod template,\nspec and resourceVersion so an edit form can be reconstructed from the\nlive cluster and the workload subsequently updated.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema),
  putKubernetesIdNamespacesNamespaceDeploymentsName: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
      tags: ['kubernetes'],
      summary: 'Update a Kubernetes deployment',
      description:
        'Update a deployment in the given namespace. The payload is merged onto the\nlive deployment: fields it does not model, such as the update strategy or\nthe pod affinity rules, are preserved, and a field left out leaves the live\nvalue untouched. The selector is immutable and is ignored.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
        'annotations?': type({ '[string]': 'string' }),
        'labels?': type({ '[string]': 'string' }),
        'pod?': KubernetesK8sPodTemplateSchema,
        'replicas?': type('number.integer'),
        'selector?': type({ '[string]': 'string' }).describe(
          'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
        ),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema),
  deleteKubernetesIdNamespacesNamespaceDeploymentsName: oc
    .route({
      method: 'DELETE',
      path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
      tags: ['kubernetes'],
      summary: 'Delete a Kubernetes deployment',
      description:
        'Delete a deployment in the given namespace. The replica sets and pods it\nowns are garbage collected by the cluster.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
      }),
    ),
  patchKubernetesIdNamespacesNamespaceDeploymentsName: oc
    .route({
      method: 'PATCH',
      path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
      tags: ['kubernetes'],
      summary: 'Annotate a Kubernetes deployment',
      description:
        'Add or overwrite annotations on a deployment and on the pods it creates.\nAnnotations the payload does not name are kept. Changing a pod annotation\nrolls the workload, which is how a rollout restart is triggered.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
        'annotations?': type({ '[string]': 'string' }),
        'podAnnotations?': type({ '[string]': 'string' }),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema),
  postKubernetesIdNamespacesNamespaceDeploymentsNameRollback: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}/rollback',
      tags: ['kubernetes'],
      summary: 'Roll a Kubernetes deployment back',
      description:
        'Roll a deployment back to an earlier revision by replaying the pod template\nthe corresponding replica set recorded. A revision of 0, or an omitted one,\nselects the revision immediately before the current.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
        'revision?': type('number.integer'),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema),
  putKubernetesIdNamespacesNamespaceDeploymentsNameScale: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}/scale',
      tags: ['kubernetes'],
      summary: 'Scale a Kubernetes deployment',
      description:
        'Set the desired replica count of a deployment in the given namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
        'replicas?': type('number.integer'),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema),
  getKubernetesIdNamespacesNamespaceEvents: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/events',
      tags: ['kubernetes'],
      summary: 'Gets kubernetes events for namespace',
      description:
        'Get events by optional query param resourceId for a given namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'resourceId?': type('string'),
      }),
    )
    .output(type(KubernetesK8sEventSchema).array()),
  getKubernetesIdNamespacesNamespaceIngresscontrollers: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/ingresscontrollers',
      tags: ['kubernetes'],
      summary: 'Get a list ingress controllers by namespace',
      description:
        'Get a list of ingress controllers for the given environment in the provided namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
      }),
    )
    .output(type(KubernetesK8sIngressControllerSchema).array()),
  putKubernetesIdNamespacesNamespaceIngresscontrollers: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}/ingresscontrollers',
      tags: ['kubernetes'],
      summary: 'Update (block/unblock) ingress controllers by namespace',
      description:
        'Update (block/unblock) ingress controllers by namespace for the provided environment.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
      }),
    ),
  getKubernetesIdNamespacesNamespaceIngresses: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/ingresses',
      tags: ['kubernetes'],
      summary: 'Get a list of Ingresses',
      description:
        'Get a list of Ingresses. If namespace is provided, it will return the list of Ingresses in that namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
      }),
    )
    .output(type(KubernetesK8sIngressInfoSchema).array()),
  postKubernetesIdNamespacesNamespaceIngresses: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/namespaces/{namespace}/ingresses',
      tags: ['kubernetes'],
      summary: 'Create an Ingress',
      description:
        'Create an Ingress for the provided environment.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'Annotations?': type({ '[string]': 'string' }),
        'ClassName?': type('string'),
        'CreationDate?': type('string'),
        'Hosts?': type('string[]'),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': type('string'),
        'Namespace?': type('string'),
        'Paths?': type(KubernetesK8sIngressPathSchema).array(),
        'TLS?': type(KubernetesK8sIngressTLSSchema).array(),
        'Type?': type('string'),
        'UID?': type('string'),
      }),
    ),
  putKubernetesIdNamespacesNamespaceIngresses: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}/ingresses',
      tags: ['kubernetes'],
      summary: 'Update an Ingress',
      description:
        'Update an Ingress for the provided environment.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'Annotations?': type({ '[string]': 'string' }),
        'ClassName?': type('string'),
        'CreationDate?': type('string'),
        'Hosts?': type('string[]'),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': type('string'),
        'Namespace?': type('string'),
        'Paths?': type(KubernetesK8sIngressPathSchema).array(),
        'TLS?': type(KubernetesK8sIngressTLSSchema).array(),
        'Type?': type('string'),
        'UID?': type('string'),
      }),
    ),
  getKubernetesIdNamespacesNamespaceIngressesIngress: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/ingresses/{ingress}',
      tags: ['kubernetes'],
      summary: 'Get an Ingress by name',
      description:
        'Get an Ingress by name for the provided environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        ingress: type('string'),
      }),
    )
    .output(KubernetesK8sIngressInfoSchema),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaims: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims',
      tags: ['kubernetes'],
      summary: 'Get PersistentVolumeClaims in a namespace',
      description:
        'Get a list of PersistentVolumeClaims in the specified namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
      }),
    )
    .output(type(KubernetesK8sPersistentVolumeClaimSchema).array()),
  postKubernetesIdNamespacesNamespacePersistentVolumeClaims: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims',
      tags: ['kubernetes'],
      summary: 'Create a PersistentVolumeClaim',
      description:
        'Create a PersistentVolumeClaim in the given namespace. The access mode\ndefaults to ReadWriteOnce and an omitted storage class leaves the choice to\nthe cluster default.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'accessModes?': type(V1PersistentVolumeAccessModeSchema).array(),
        'annotations?': type({ '[string]': 'string' }),
        'labels?': type({ '[string]': 'string' }),
        'name?': type('string'),
        'storage?': type('string'),
        'storageClass?': type('string'),
        'volumeMode?': V1PersistentVolumeModeSchema,
      }),
    )
    .output(KubernetesK8sPersistentVolumeClaimSchema),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaimsName: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims/{name}',
      tags: ['kubernetes'],
      summary: 'Get a specific PersistentVolumeClaim',
      description:
        'Get a PersistentVolumeClaim by name within a namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
      }),
    )
    .output(KubernetesK8sPersistentVolumeClaimSchema),
  getKubernetesIdNamespacesNamespacePods: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/pods',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes pods within a namespace',
      description:
        'Get the list of Kubernetes pods in the given namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'labelSelector?': type('string'),
        'fieldSelector?': type('string'),
      }),
    )
    .output(KubernetesKubernetesPodListResponseSchema),
  deleteKubernetesIdNamespacesNamespacePodsName: oc
    .route({
      method: 'DELETE',
      path: '/kubernetes/{id}/namespaces/{namespace}/pods/{name}',
      tags: ['kubernetes'],
      summary: 'Delete a kubernetes pod',
      description:
        'Delete a single Kubernetes pod in the given namespace. The owning\ncontroller (Deployment, StatefulSet, DaemonSet, ...) is responsible\nfor recreating the pod. For naked pods the pod is removed permanently.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
      }),
    ),
  getKubernetesIdNamespacesNamespacePodsNameLog: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/pods/{name}/log',
      tags: ['kubernetes'],
      summary: 'Get logs for a Kubernetes pod',
      description:
        'Stream the logs for a pod in the given namespace as text/plain. When\nfollow is set the response stays open and emits new log lines until the\nclient disconnects. When the pod has more than one container, the\ncontainer query parameter is required.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
        'container?': type('string'),
        'tailLines?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sinceSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'previous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postKubernetesIdNamespacesNamespacePodsNameRestart: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/namespaces/{namespace}/pods/{name}/restart',
      tags: ['kubernetes'],
      summary: 'Restart all containers in a Kubernetes pod',
      description:
        'Restart all containers in a single Kubernetes pod in place using\nthe Kubernetes 1.35 alpha pod-restart subresource. The pod itself\nis preserved. Requires the cluster to expose the corresponding\nsubresource (and the matching feature gate to be enabled).\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
      }),
    ),
  getKubernetesIdNamespacesNamespaceReplicasets: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/replicasets',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes replica sets within a namespace',
      description:
        'Get the list of Kubernetes replica sets in the given namespace, optionally\nrestricted to those owned by a given deployment. This backs the deployment\nrevisions view. The response uses the Kubernetes list shape ({items: [...]}).\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'deployment?': type('string'),
        'labelSelector?': type('string'),
        'fieldSelector?': type('string'),
      }),
    )
    .output(KubernetesKubernetesReplicaSetListResponseSchema),
  getKubernetesIdNamespacesNamespaceResourceQuotas: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/resource_quotas',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes resource quotas within a namespace',
      description:
        'Get the list of Kubernetes resource quotas in the given namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
      }),
    )
    .output(KubernetesKubernetesResourceQuotaListResponseSchema),
  postKubernetesIdNamespacesNamespaceSecrets: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/namespaces/{namespace}/secrets',
      tags: ['kubernetes'],
      summary: 'Create a Secret',
      description:
        "Create a Secret in the given namespace. Data values are sent as plain\nstrings and encoded server-side. The response carries the created\nSecret's metadata only, not its data.\n**Access policy**: Authenticated user.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'Annotations?': type({ '[string]': 'string' }),
        'Data?': type({ '[string]': 'string' }),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': type('string'),
        'SecretType?': type('string'),
      }),
    )
    .output(KubernetesK8sSecretSchema),
  getKubernetesIdNamespacesNamespaceSecretsSecret: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
      tags: ['kubernetes'],
      summary: 'Get a Secret',
      description:
        'Get a Secret by name for a given namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        secret: type('string'),
      }),
    )
    .output(KubernetesK8sSecretSchema),
  putKubernetesIdNamespacesNamespaceSecretsSecret: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
      tags: ['kubernetes'],
      summary: 'Update a Secret',
      description:
        "Update a Secret in the given namespace. A nil field leaves the live value\nuntouched, so an empty map clears it, and the secret type cannot be\nchanged. The response carries the updated Secret's metadata only.\n**Access policy**: Authenticated user.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        secret: type('string'),
        'Annotations?': type({ '[string]': 'string' }),
        'Data?': type({ '[string]': 'string' }),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': type('string'),
        'SecretType?': type('string'),
      }),
    )
    .output(KubernetesK8sSecretSchema),
  deleteKubernetesIdNamespacesNamespaceSecretsSecret: oc
    .route({
      method: 'DELETE',
      path: '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
      tags: ['kubernetes'],
      summary: 'Delete a Secret',
      description:
        'Delete a Secret in the given namespace.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        secret: type('string'),
      }),
    ),
  getKubernetesIdNamespacesNamespaceServiceAccountsName: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/service_accounts/{name}',
      tags: ['kubernetes'],
      summary: 'Get a kubernetes service account',
      description:
        'Get a kubernetes service account in the given namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
      }),
    )
    .output(KubernetesK8sServiceAccountSchema),
  putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}/service_accounts/{name}/image_pull_secrets',
      tags: ['kubernetes'],
      summary: 'Update image pull secrets for a service account',
      description:
        'Replace the imagePullSecrets list on a service account with the provided list.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        name: type('string'),
        'secretNames?': type('string[]'),
      }),
    ),
  getKubernetesIdNamespacesNamespaceServices: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/services',
      tags: ['kubernetes'],
      summary: 'Get a list of services for a given namespace',
      description:
        'Get a list of services for a given namespace.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
      }),
    )
    .output(type(KubernetesK8sServiceInfoSchema).array()),
  postKubernetesIdNamespacesNamespaceServices: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/namespaces/{namespace}/services',
      tags: ['kubernetes'],
      summary: 'Create a service',
      description:
        'Create a service within a given namespace\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'AllocateLoadBalancerNodePorts?': type('boolean'),
        'Annotations?': type({ '[string]': 'string' }),
        'Applications?': type(KubernetesK8sApplicationSchema)
          .array()
          .describe('serviceList screen'),
        'ClusterIPs?': type('string[]'),
        'CreationDate?': type('string'),
        'ExternalIPs?': type('string[]'),
        'ExternalName?': type('string'),
        'IngressStatus?': type(KubernetesK8sServiceIngressSchema).array(),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': type('string'),
        'Namespace?': type('string'),
        'Ports?': type(KubernetesK8sServicePortSchema).array(),
        'Selector?': type({ '[string]': 'string' }),
        'Type?': type('string'),
        'UID?': type('string'),
      }),
    ),
  putKubernetesIdNamespacesNamespaceServices: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}/services',
      tags: ['kubernetes'],
      summary: 'Update a service',
      description:
        'Update a service within a given namespace.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'AllocateLoadBalancerNodePorts?': type('boolean'),
        'Annotations?': type({ '[string]': 'string' }),
        'Applications?': type(KubernetesK8sApplicationSchema)
          .array()
          .describe('serviceList screen'),
        'ClusterIPs?': type('string[]'),
        'CreationDate?': type('string'),
        'ExternalIPs?': type('string[]'),
        'ExternalName?': type('string'),
        'IngressStatus?': type(KubernetesK8sServiceIngressSchema).array(),
        'Labels?': type({ '[string]': 'string' }),
        'Name?': type('string'),
        'Namespace?': type('string'),
        'Ports?': type(KubernetesK8sServicePortSchema).array(),
        'Selector?': type({ '[string]': 'string' }),
        'Type?': type('string'),
        'UID?': type('string'),
      }),
    ),
  putKubernetesIdNamespacesNamespaceSystem: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/namespaces/{namespace}/system',
      tags: ['kubernetes'],
      summary: 'Toggle the system state for a namespace',
      description:
        'Toggle the system state for a namespace\n**Access policy**: Administrator or environment administrator.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'System?': type('boolean').describe(
          'Toggle the system state of this namespace to true or false',
        ),
      }),
    ),
  getKubernetesIdNamespacesNamespaceVolumes: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/{namespace}/volumes',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes volumes within a namespace in the given Portainer environment',
      description:
        'Get a list of kubernetes volumes within the specified namespace in the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        'withApplications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ '[string]': KubernetesK8sVolumeInfoSchema })),
  getKubernetesIdNamespacesCount: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/namespaces/count',
      tags: ['kubernetes'],
      summary:
        'Get the total number of kubernetes namespaces within the given Portainer environment.',
      description:
        "Get the total number of kubernetes namespaces within the given environment, including the system namespaces. The total count depends on the user's role and permissions.\n**Access policy**: Authenticated user.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer')),
  getKubernetesIdNodes: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/nodes',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes cluster nodes',
      description:
        'Returns the list of Kubernetes nodes for the selected environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesKubernetesNodeResponseSchema).array()),
  postKubernetesIdNodesNameDrain: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/nodes/{name}/drain',
      tags: ['kubernetes'],
      summary: 'Drain a Kubernetes node',
      description:
        'Drain a Kubernetes node by safely evicting all pods from the node, preparing it for maintenance or removal\n**Access policy**: authenticated',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
        'DeleteEmptyDirData?': type('boolean').describe(
          'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
        ),
        'DisableEviction?': type('boolean').describe(
          'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
        ),
        'Force?': type('boolean').describe(
          'Force allows deletion of standalone pods not managed by a controller.',
        ),
        'GracePeriodSeconds?': type('number.integer').describe(
          "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
        ),
        'IgnoreDaemonSets?': type('boolean').describe(
          'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
        ),
        'TimeoutSeconds?': type('number.integer').describe(
          'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
        ),
      }),
    ),
  getKubernetesIdNodesLimits: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/nodes_limits',
      tags: ['kubernetes'],
      summary: 'Get CPU and memory limits of all nodes within k8s cluster',
      description:
        'Get CPU and memory limits of all nodes within k8s cluster.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerK8sNodesLimitsSchema),
  getKubernetesIdPersistentVolumeClaims: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/persistent_volume_claims',
      tags: ['kubernetes'],
      summary: 'Get all PersistentVolumeClaims',
      description:
        'Get a list of all PersistentVolumeClaims within the given environment. Scoped by namespace for non-admin users.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sPersistentVolumeClaimSchema).array()),
  postKubernetesIdPersistentVolumeClaimsDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/persistent_volume_claims/delete',
      tags: ['kubernetes'],
      summary: 'Delete PersistentVolumeClaims',
      description:
        'Delete the provided list of PersistentVolumeClaims.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  putKubernetesIdPersistentVolumeClaimsResize: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/persistent_volume_claims/resize',
      tags: ['kubernetes'],
      summary: 'Resize a PersistentVolumeClaim',
      description:
        'Resize a PVC to a new size. The StorageClass must support volume expansion.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'namespace?': type('string'),
        'newSize?': type('string'),
      }),
    ),
  getKubernetesIdPersistentVolumes: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/persistent_volumes',
      tags: ['kubernetes'],
      summary: 'Get all PersistentVolumes in the cluster',
      description:
        'Get a list of all PersistentVolumes in the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sPersistentVolumeSchema).array()),
  getKubernetesIdPersistentVolumesName: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/persistent_volumes/{name}',
      tags: ['kubernetes'],
      summary: 'Get a specific PersistentVolume',
      description:
        'Get a PersistentVolume by name in the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
      }),
    )
    .output(KubernetesK8sPersistentVolumeSchema),
  postKubernetesIdPersistentVolumesDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/persistent_volumes/delete',
      tags: ['kubernetes'],
      summary: 'Delete PersistentVolumes',
      description:
        'Delete the provided list of PersistentVolumes.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  putKubernetesIdPersistentVolumesReclaimPolicy: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/persistent_volumes/reclaim_policy',
      tags: ['kubernetes'],
      summary: 'Update reclaim policy of a PersistentVolume',
      description:
        'Update the reclaim policy of a PersistentVolume.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'reclaimPolicy?': V1PersistentVolumeReclaimPolicySchema,
      }),
    ),
  getKubernetesIdPods: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/pods',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes pods',
      description:
        'Get the list of Kubernetes pods across all namespaces the user can access.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'labelSelector?': type('string'),
        'fieldSelector?': type('string'),
      }),
    )
    .output(KubernetesKubernetesPodListResponseSchema),
  getKubernetesIdRbacEnabled: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/rbac_enabled',
      tags: ['kubernetes'],
      summary: 'Check if RBAC is enabled',
      description:
        'Check if RBAC is enabled in the specified Kubernetes cluster.\n**Access policy**: Authenticated user.',
      successDescription: 'RBAC status',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  postKubernetesIdRoleBindingsDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/role_bindings/delete',
      tags: ['kubernetes'],
      summary: 'Delete role bindings',
      description:
        'Delete the provided list of role bindings.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdRolebindings: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/rolebindings',
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes role bindings',
      description:
        'Get a list of kubernetes role bindings that the user has access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sRoleBindingSchema).array()),
  getKubernetesIdRoles: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/roles',
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes roles',
      description:
        'Get a list of kubernetes roles that the user has access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sRoleSchema).array()),
  postKubernetesIdRolesDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/roles/delete',
      tags: ['kubernetes'],
      summary: 'Delete roles',
      description: 'Delete the provided list of roles.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdSecrets: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/secrets',
      tags: ['kubernetes'],
      summary: 'Get a list of Secrets',
      description:
        'Get a list of Secrets for a given namespace. If isUsed is set to true, information about the applications that use the secrets is also returned.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        isUsed: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(KubernetesK8sSecretSchema).array()),
  getKubernetesIdSecretsCount: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/secrets/count',
      tags: ['kubernetes'],
      summary: 'Get Secrets count',
      description:
        'Get the count of Secrets across all namespaces that the user has access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer')),
  postKubernetesIdServiceAccountsDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/service_accounts/delete',
      tags: ['kubernetes'],
      summary: 'Delete service accounts',
      description:
        'Delete the provided list of service accounts.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdServiceaccounts: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/serviceaccounts',
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes service accounts',
      description:
        'Get a list of kubernetes service accounts that the user has access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sServiceAccountSchema).array()),
  getKubernetesIdServices: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/services',
      tags: ['kubernetes'],
      summary: 'Get a list of services',
      description:
        'Get a list of services that the user has access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'withApplications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(KubernetesK8sServiceInfoSchema).array()),
  getKubernetesIdServicesCount: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/services/count',
      tags: ['kubernetes'],
      summary: 'Get services count',
      description:
        'Get the count of services that the user has access to.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer')),
  postKubernetesIdServicesDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/services/delete',
      tags: ['kubernetes'],
      summary: 'Delete services',
      description: 'Delete the provided list of services.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdStorageClasses: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/storage_classes',
      tags: ['kubernetes'],
      summary: 'Get all StorageClasses',
      description:
        'Get a list of all StorageClasses in the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(KubernetesK8sStorageClassSchema).array()),
  getKubernetesIdStorageClassesName: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/storage_classes/{name}',
      tags: ['kubernetes'],
      summary: 'Get a specific StorageClass',
      description:
        'Get a StorageClass by name in the given environment.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
      }),
    )
    .output(KubernetesK8sStorageClassSchema),
  putKubernetesIdStorageClassesNameDefault: oc
    .route({
      method: 'PUT',
      path: '/kubernetes/{id}/storage_classes/{name}/default',
      tags: ['kubernetes'],
      summary: 'Set a StorageClass as default',
      description:
        'Set the specified StorageClass as the cluster default, removing default from any other.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
      }),
    ),
  postKubernetesIdStorageClassesDelete: oc
    .route({
      method: 'POST',
      path: '/kubernetes/{id}/storage_classes/delete',
      tags: ['kubernetes'],
      summary: 'Delete StorageClasses',
      description:
        'Delete the provided list of StorageClasses.\n**Access policy**: Authenticated user.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKubernetesIdVersion: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/version',
      tags: ['kubernetes'],
      summary: 'Get the Kubernetes cluster version and Portainer-relevant capabilities',
      description:
        "Get the Kubernetes cluster version (major, minor, gitVersion, ...)\nas reported by the cluster's discovery API, augmented with capability\nflags Portainer uses to gate UI features (e.g. supportsPodRestart).\n**Access policy**: Authenticated user.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(KubernetesKubernetesVersionResponseSchema),
  getKubernetesIdVolumes: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/volumes',
      tags: ['kubernetes'],
      summary: 'Get Kubernetes volumes within the given Portainer environment',
      description:
        'Get a list of all kubernetes volumes within the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'withApplications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ '[string]': KubernetesK8sVolumeInfoSchema })),
  getKubernetesIdVolumesNamespaceVolume: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/volumes/{namespace}/{volume}',
      tags: ['kubernetes'],
      summary: 'Get a Kubernetes volume within the given Portainer environment',
      description:
        'Get a Kubernetes volume within the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        volume: type('string'),
      }),
    )
    .output(KubernetesK8sVolumeInfoSchema),
  getKubernetesIdVolumesCount: oc
    .route({
      method: 'GET',
      path: '/kubernetes/{id}/volumes/count',
      tags: ['kubernetes'],
      summary: 'Get the total number of kubernetes volumes within the given Portainer environment.',
      description:
        "Get the total number of kubernetes volumes within the given environment (Endpoint). The total count depends on the user's role and permissions. The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer')),
  getKubernetesConfig: oc
    .route({
      method: 'GET',
      path: '/kubernetes/config',
      tags: ['kubernetes'],
      summary: 'Generate a kubeconfig file',
      description:
        'Generate a kubeconfig file that allows a client to communicate with the Kubernetes API server\n**Access policy**: Authenticated user.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
        'excludeIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
      }),
    )
    .output(type('unknown')),
  postLdapCheck: oc
    .route({
      method: 'POST',
      path: '/ldap/check',
      tags: ['ldap'],
      summary: 'Test LDAP connectivity',
      description: 'Test LDAP connectivity using LDAP details\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(LdapCheckPayloadSchema),
  getMotd: oc
    .route({
      method: 'GET',
      path: '/motd',
      tags: ['motd'],
      summary: 'fetches the message of the day',
      description: '**Access policy**: restricted',
    })
    .output(MotdMotdSchema),
  getRegistries: oc
    .route({
      method: 'GET',
      path: '/registries',
      tags: ['registries'],
      summary: 'List Registries',
      description:
        'List all registries based on the current user authorizations.\nWill return all registries if using an administrator account otherwise it\nwill only return authorized registries.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .output(type(PortainerRegistrySchema).array()),
  postRegistries: oc
    .route({
      method: 'POST',
      path: '/registries',
      tags: ['registries'],
      summary: 'Create a new registry',
      description: 'Create a new registry.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(RegistriesRegistryCreatePayloadSchema)
    .output(PortainerRegistrySchema),
  getRegistriesId: oc
    .route({
      method: 'GET',
      path: '/registries/{id}',
      tags: ['registries'],
      summary: 'Inspect a registry',
      description: 'Retrieve details about a registry.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerRegistrySchema),
  putRegistriesId: oc
    .route({
      method: 'PUT',
      path: '/registries/{id}',
      tags: ['registries'],
      summary: 'Update a registry',
      description: 'Update a registry\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Authentication: type('boolean').describe('Is authentication against this registry enabled'),
        'BaseURL?': type('string').describe('BaseURL is used for quay registry'),
        'Ecr?': PortainerEcrDataSchema.describe('ECR data'),
        Name: type('string').describe('Name that will be used to identify this registry'),
        'Password?': type('string').describe(
          'Password used to authenticate against this registry. required when Authentication is true',
        ),
        'Quay?': PortainerQuayRegistryDataSchema.describe('Quay data'),
        'RegistryAccesses?': PortainerRegistryAccessesSchema.describe('Registry access control'),
        URL: type('string').describe('URL or IP address of the Docker registry'),
        'Username?': type('string').describe(
          'Username used to authenticate against this registry. Required when Authentication is true',
        ),
      }),
    )
    .output(PortainerRegistrySchema),
  deleteRegistriesId: oc
    .route({
      method: 'DELETE',
      path: '/registries/{id}',
      tags: ['registries'],
      summary: 'Remove a registry',
      description: 'Remove a registry\n**Access policy**: restricted',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postRegistriesIdConfigure: oc
    .route({
      method: 'POST',
      path: '/registries/{id}/configure',
      tags: ['registries'],
      summary: 'Configures a registry',
      description: 'Configures a registry.\n**Access policy**: restricted',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Authentication: type('boolean').describe('Is authentication against this registry enabled'),
        'Password?': type('string').describe(
          'Password used to authenticate against this registry. required when Authentication is true',
        ),
        'Region?': type('string').describe('ECR region'),
        'TLS?': type('boolean').describe('Use TLS'),
        'TLSCACertFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe('The TLS CA certificate file'),
        'TLSCertFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe('The TLS client certificate file'),
        'TLSKeyFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe('The TLS client key file'),
        'TLSSkipVerify?': type('boolean').describe(
          'Skip the verification of the server TLS certificate',
        ),
        'Username?': type('string').describe(
          'Username used to authenticate against this registry. Required when Authentication is true',
        ),
      }),
    ),
  postRegistriesPing: oc
    .route({
      method: 'POST',
      path: '/registries/ping',
      tags: ['registries'],
      summary: 'Test registry connection',
      description:
        'Test connection to a registry with provided credentials\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(RegistriesRegistryPingPayloadSchema)
    .output(RegistriesRegistryPingResponseSchema),
  postResourceControls: oc
    .route({
      method: 'POST',
      path: '/resource_controls',
      tags: ['resource_controls'],
      summary: 'Create a new resource control',
      description:
        'Create a new resource control to restrict access to a Docker resource.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(ResourcecontrolsResourceControlCreatePayloadSchema)
    .output(PortainerResourceControlSchema),
  putResourceControlsId: oc
    .route({
      method: 'PUT',
      path: '/resource_controls/{id}',
      tags: ['resource_controls'],
      summary: 'Update a resource control',
      description: 'Update a resource control\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AdministratorsOnly?': type('boolean').describe('Permit access to resource only to admins'),
        'Public?': type('boolean').describe('Permit access to the associated resource to any user'),
        'Teams?': type('number.integer[]').describe(
          'List of team identifiers with access to the associated resource',
        ),
        'Users?': type('number.integer[]').describe(
          'List of user identifiers with access to the associated resource',
        ),
      }),
    )
    .output(PortainerResourceControlSchema),
  deleteResourceControlsId: oc
    .route({
      method: 'DELETE',
      path: '/resource_controls/{id}',
      tags: ['resource_controls'],
      summary: 'Remove a resource control',
      description: 'Remove a resource control.\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postRestore: oc
    .route({
      method: 'POST',
      path: '/restore',
      tags: ['backup'],
      summary: 'Triggers a system restore using provided backup file',
      description:
        'Triggers a system restore using provided backup file\n**Access policy**: public (requires the X-Setup-Token header on an uninitialized instance unless --no-setup-token is set)',
      successDescription: 'Success',
    })
    .input(BackupRestorePayloadSchema),
  getRoles: oc
    .route({
      method: 'GET',
      path: '/roles',
      tags: ['roles'],
      summary: 'List roles',
      description: 'List all roles available for use\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .output(type(PortainerRoleSchema).array()),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      tags: ['settings'],
      summary: 'Retrieve Portainer settings',
      description: 'Retrieve Portainer settings.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .output(PortainerSettingsSchema),
  putSettings: oc
    .route({
      method: 'PUT',
      path: '/settings',
      tags: ['settings'],
      summary: 'Update Portainer settings',
      description: 'Update Portainer settings.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(SettingsSettingsUpdatePayloadSchema)
    .output(PortainerSettingsSchema),
  getSettingsPublic: oc
    .route({
      method: 'GET',
      path: '/settings/public',
      tags: ['settings'],
      summary: 'Retrieve Portainer public settings',
      description:
        'Retrieve public settings. Returns a small set of settings that are not reserved to administrators only.\n**Access policy**: public',
      successDescription: 'Success',
    })
    .output(SettingsPublicSettingsResponseSchema),
  getSsl: oc
    .route({
      method: 'GET',
      path: '/ssl',
      tags: ['ssl'],
      summary: 'Inspect the ssl settings',
      description: 'Retrieve the ssl settings.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .output(PortainerSSLSettingsSchema),
  putSsl: oc
    .route({
      method: 'PUT',
      path: '/ssl',
      tags: ['ssl'],
      summary: 'Update the ssl settings',
      description: 'Update the ssl settings.\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(SslSslUpdatePayloadSchema),
  getStacks: oc
    .route({
      method: 'GET',
      path: '/stacks',
      tags: ['stacks'],
      summary: 'List stacks',
      description:
        'List all stacks based on the current user authorizations.\nWill return all stacks if using an administrator account otherwise it\nwill only return the list of stacks the user have access to.\nLimited stacks will not be returned by this endpoint.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(type({ 'filters?': type('string') })),
  getStacksId: oc
    .route({
      method: 'GET',
      path: '/stacks/{id}',
      tags: ['stacks'],
      summary: 'Inspect a stack',
      description: 'Retrieve details about a stack.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(StacksStackResponseSchema),
  putStacksId: oc
    .route({
      method: 'PUT',
      path: '/stacks/{id}',
      tags: ['stacks'],
      summary: 'Update a stack',
      description: 'Update a stack, only for file based stacks.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'endpointId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment(endpoint) variables used during stack deployment'),
        'Prune?': type('boolean').describe('Prune services that are no longer referenced'),
        'PullImage?': type('boolean').describe(
          'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
        ),
        'RepullImageAndRedeploy?': type('boolean').describe(
          'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
        ),
        'StackFileContent?': type('string').describe('New content of the Stack file'),
      }),
    )
    .output(PortainerStackSchema),
  deleteStacksId: oc
    .route({
      method: 'DELETE',
      path: '/stacks/{id}',
      tags: ['stacks'],
      summary: 'Remove a stack',
      description: 'Remove a stack.\n**Access policy**: restricted',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'external?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  putStacksIdAssociate: oc
    .route({
      method: 'PUT',
      path: '/stacks/{id}/associate',
      tags: ['stacks'],
      summary: 'Associate an orphaned stack to a new environment(endpoint)',
      description: '**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        swarmId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        orphanedRunning: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PortainerStackSchema),
  getStacksIdFile: oc
    .route({
      method: 'GET',
      path: '/stacks/{id}/file',
      tags: ['stacks'],
      summary: 'Retrieve the content of the Stack file for the specified stack',
      description: 'Get Stack file content.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(StacksStackFileResponseSchema),
  postStacksIdGit: oc
    .route({
      method: 'POST',
      path: '/stacks/{id}/git',
      tags: ['stacks'],
      summary: "Update a stack's Git configs",
      description:
        'Update the Git settings in a stack, e.g., RepositoryReferenceName and AutoUpdate. When SourceID is set, URL/auth/TLS are taken from the referenced Source.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'endpointId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AdditionalFiles?': type('string[]'),
        'AutoUpdate?': PortainerAutoUpdateSettingsSchema,
        'ConfigFilePath?': type('string'),
        'Env?': type(PortainerPairSchema).array(),
        'Prune?': type('boolean'),
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication.',
        ),
        'RepositoryReferenceName?': type('string'),
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
        ),
      }),
    )
    .output(StacksStackResponseSchema),
  putStacksIdGitRedeploy: oc
    .route({
      method: 'PUT',
      path: '/stacks/{id}/git/redeploy',
      tags: ['stacks'],
      summary: 'Redeploy a stack',
      description: 'Pull and redeploy a stack via Git\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'endpointId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Env?': type(PortainerPairSchema).array(),
        'Prune?': type('boolean'),
        'PullImage?': type('boolean').describe(
          'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
        ),
        'RepositoryAuthentication?': type('boolean').describe(
          'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
        ),
        'RepositoryReferenceName?': type('string'),
        'RepositoryUsername?': type('string'),
        'RepullImageAndRedeploy?': type('boolean').describe(
          'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
        ),
        'StackName?': type('string'),
      }),
    )
    .output(PortainerStackSchema),
  postStacksIdMigrate: oc
    .route({
      method: 'POST',
      path: '/stacks/{id}/migrate',
      tags: ['stacks'],
      summary: 'Migrate a stack to another environment(endpoint)',
      description:
        'Migrate a stack from an environment(endpoint) to another environment(endpoint). It will re-create the stack inside the target environment(endpoint) before removing the original stack.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        EndpointID: type('number.integer').describe(
          'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
        ),
        'Name?': type('string').describe('If provided will rename the migrated stack'),
        'SwarmID?': type('string').describe(
          'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
        ),
      }),
    )
    .output(PortainerStackSchema),
  postStacksIdStart: oc
    .route({
      method: 'POST',
      path: '/stacks/{id}/start',
      tags: ['stacks'],
      summary: 'Starts a stopped Stack',
      description: 'Starts a stopped Stack.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postStacksIdStop: oc
    .route({
      method: 'POST',
      path: '/stacks/{id}/stop',
      tags: ['stacks'],
      summary: 'Stop a running Stack',
      description: 'Stop a running Stack.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postStacksCreateKubernetesRepository: oc
    .route({
      method: 'POST',
      path: '/stacks/create/kubernetes/repository',
      tags: ['stacks'],
      summary: 'Deploy a new kubernetes stack from a git repository',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AdditionalFiles?': type('string[]'),
        'AutoUpdate?': PortainerAutoUpdateSettingsSchema,
        'ComposeFormat?': type('boolean'),
        'ManifestFile?': type('string'),
        'Namespace?': type('string'),
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication.',
        ),
        'RepositoryReferenceName?': type('string').describe(
          'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
        ),
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        'StackName?': type('string'),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        ),
      }),
    )
    .output(StacksCreateKubernetesStackResponseSchema),
  postStacksCreateKubernetesString: oc
    .route({
      method: 'POST',
      path: '/stacks/create/kubernetes/string',
      tags: ['stacks'],
      summary: 'Deploy a new kubernetes stack from a file',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ComposeFormat?': type('boolean'),
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        'Namespace?': type('string'),
        'StackFileContent?': type('string'),
        'StackName?': type('string'),
      }),
    )
    .output(StacksCreateKubernetesStackResponseSchema),
  postStacksCreateKubernetesUrl: oc
    .route({
      method: 'POST',
      path: '/stacks/create/kubernetes/url',
      tags: ['stacks'],
      summary: 'Deploy a new kubernetes stack from a url',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ComposeFormat?': type('boolean'),
        'ManifestURL?': type('string'),
        'Namespace?': type('string'),
        'StackName?': type('string'),
      }),
    )
    .output(StacksCreateKubernetesStackResponseSchema),
  postStacksCreateStandaloneFile: oc
    .route({
      method: 'POST',
      path: '/stacks/create/standalone/file',
      tags: ['stacks'],
      summary: 'Deploy a new compose stack from a file',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerStackSchema),
  postStacksCreateStandaloneRepository: oc
    .route({
      method: 'POST',
      path: '/stacks/create/standalone/repository',
      tags: ['stacks'],
      summary: 'Deploy a new compose stack from repository',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AdditionalFiles?': type('string[]').describe(
          'Applicable when deploying with multiple stack files',
        ),
        'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe(
          'Optional GitOps update configuration',
        ),
        'ComposeFile?': type('string').describe('Path to the Stack file inside the Git repository'),
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment variables used during stack deployment'),
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        Name: type('string').describe('Name of the stack'),
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication.',
        ),
        'RepositoryReferenceName?': type('string').describe(
          'Reference name of a Git repository hosting the Stack file',
        ),
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        ),
      }),
    )
    .output(PortainerStackSchema),
  postStacksCreateStandaloneString: oc
    .route({
      method: 'POST',
      path: '/stacks/create/standalone/string',
      tags: ['stacks'],
      summary: 'Deploy a new compose stack from a text',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment variables used during stack deployment'),
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        Name: type('string').describe('Name of the stack'),
        StackFileContent: type('string').describe('Content of the Stack file'),
      }),
    )
    .output(PortainerStackSchema),
  postStacksCreateSwarmFile: oc
    .route({
      method: 'POST',
      path: '/stacks/create/swarm/file',
      tags: ['stacks'],
      summary: 'Deploy a new swarm stack from a file',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerStackSchema),
  postStacksCreateSwarmRepository: oc
    .route({
      method: 'POST',
      path: '/stacks/create/swarm/repository',
      tags: ['stacks'],
      summary: 'Deploy a new swarm stack from a git repository',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AdditionalFiles?': type('string[]').describe(
          'Applicable when deploying with multiple stack files',
        ),
        'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe(
          'Optional GitOps update configuration',
        ),
        'ComposeFile?': type('string').describe('Path to the Stack file inside the Git repository'),
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment variables used during stack deployment'),
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        Name: type('string').describe('Name of the stack'),
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication.',
        ),
        'RepositoryReferenceName?': type('string').describe(
          'Reference name of a Git repository hosting the Stack file',
        ),
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        SwarmID: type('string').describe('Swarm cluster identifier'),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        ),
      }),
    )
    .output(PortainerStackSchema),
  postStacksCreateSwarmString: oc
    .route({
      method: 'POST',
      path: '/stacks/create/swarm/string',
      tags: ['stacks'],
      summary: 'Deploy a new swarm stack from a text',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment variables used during stack deployment'),
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        Name: type('string').describe('Name of the stack'),
        StackFileContent: type('string').describe('Content of the Stack file'),
        SwarmID: type('string').describe('Swarm cluster identifier'),
      }),
    )
    .output(PortainerStackSchema),
  deleteStacksNameName: oc
    .route({
      method: 'DELETE',
      path: '/stacks/name/{name}',
      tags: ['stacks'],
      summary: 'Remove Kubernetes stacks by name',
      description: 'Remove a stack.\n**Access policy**: restricted',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string'),
        'external?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postStacksWebhooksWebhookID: oc
    .route({
      method: 'POST',
      path: '/stacks/webhooks/{webhookID}',
      tags: ['stacks'],
      summary: 'Webhook for triggering stack updates from git',
      description: '**Access policy**: public',
      successDescription: 'Success',
    })
    .input(type({ webhookID: type('string') })),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['status'],
      summary: 'Check Portainer status',
      description:
        'Deprecated: use the `/system/status` endpoint instead.\nRetrieve Portainer status\n**Access policy**: public',
      deprecated: true,
      successDescription: 'Success',
    })
    .output(SystemStatusSchema),
  getSystemInfo: oc
    .route({
      method: 'GET',
      path: '/system/info',
      tags: ['system'],
      summary: 'Retrieve system info',
      description: '**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .output(SystemSystemInfoResponseSchema),
  getSystemNodes: oc
    .route({
      method: 'GET',
      path: '/system/nodes',
      tags: ['system'],
      summary: 'Retrieve the count of nodes',
      description: '**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .output(SystemNodesCountResponseSchema),
  getSystemStatus: oc
    .route({
      method: 'GET',
      path: '/system/status',
      tags: ['system'],
      summary: 'Check Portainer status',
      description: 'Retrieve Portainer status\n**Access policy**: public',
      successDescription: 'Success',
    })
    .output(SystemStatusSchema),
  postSystemUpgrade: oc
    .route({
      method: 'POST',
      path: '/system/upgrade',
      tags: ['system'],
      summary: 'Upgrade Portainer to BE',
      description: 'Upgrade Portainer to BE\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .output(SystemStatusSchema),
  getSystemVersion: oc
    .route({
      method: 'GET',
      path: '/system/version',
      tags: ['system'],
      summary: 'Check for portainer updates',
      description: 'Check if portainer has an update available\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .output(SystemVersionResponseSchema),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['tags'],
      summary: 'List tags',
      description: 'List tags.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .output(type(PortainerTagSchema).array()),
  postTags: oc
    .route({
      method: 'POST',
      path: '/tags',
      tags: ['tags'],
      summary: 'Create a new tag',
      description: 'Create a new tag.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(TagsTagCreatePayloadSchema)
    .output(PortainerTagSchema),
  deleteTagsId: oc
    .route({
      method: 'DELETE',
      path: '/tags/{id}',
      tags: ['tags'],
      summary: 'Remove a tag',
      description: 'Remove a tag.\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getTeamMemberships: oc
    .route({
      method: 'GET',
      path: '/team_memberships',
      tags: ['team_memberships'],
      summary: 'List team memberships',
      description:
        'List team memberships. Access is only available to administrators and team leaders. Team leaders only see memberships of teams they lead.\n**Access policy**: administrator or team leader',
      successDescription: 'Success',
    })
    .output(type(PortainerTeamMembershipSchema).array()),
  postTeamMemberships: oc
    .route({
      method: 'POST',
      path: '/team_memberships',
      tags: ['team_memberships'],
      summary: 'Create a new team membership',
      description:
        'Create a new team memberships. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      successDescription: 'Success',
    })
    .input(TeammembershipsTeamMembershipCreatePayloadSchema)
    .output(PortainerTeamMembershipSchema),
  putTeamMembershipsId: oc
    .route({
      method: 'PUT',
      path: '/team_memberships/{id}',
      tags: ['team_memberships'],
      summary: 'Update a team membership',
      description:
        'Update a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Role: type('1 | 2').describe(
          'Role for the user inside the team (1 for leader and 2 for regular member)',
        ),
        TeamID: type('number.integer').describe('Team identifier'),
        UserID: type('number.integer').describe('User identifier'),
      }),
    )
    .output(PortainerTeamMembershipSchema),
  deleteTeamMembershipsId: oc
    .route({
      method: 'DELETE',
      path: '/team_memberships/{id}',
      tags: ['team_memberships'],
      summary: 'Remove a team membership',
      description:
        'Remove a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['teams'],
      summary: 'List teams',
      description:
        'List teams. For non-administrator users, will only list the teams they are member of.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        'onlyLedTeams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'environmentId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PortainerTeamSchema).array()),
  postTeams: oc
    .route({
      method: 'POST',
      path: '/teams',
      tags: ['teams'],
      summary: 'Create a new team',
      description: 'Create a new team.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(TeamsTeamCreatePayloadSchema)
    .output(PortainerTeamSchema),
  getTeamsId: oc
    .route({
      method: 'GET',
      path: '/teams/{id}',
      tags: ['teams'],
      summary: 'Inspect a team',
      description:
        'Retrieve details about a team. Access is only available for administrator and leaders of that team.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerTeamSchema),
  putTeamsId: oc
    .route({
      method: 'PUT',
      path: '/teams/{id}',
      tags: ['teams'],
      summary: 'Update a team',
      description: 'Update a team.\n**Access policy**: administrator',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Name?': type('string').describe('Name'),
      }),
    )
    .output(PortainerTeamSchema),
  deleteTeamsId: oc
    .route({
      method: 'DELETE',
      path: '/teams/{id}',
      tags: ['teams'],
      summary: 'Remove a team',
      description: 'Remove a team.\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getTeamsIdMemberships: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/memberships',
      tags: ['team_memberships'],
      summary: 'List team memberships',
      description:
        'List team memberships. Access is only available to administrators and team leaders.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PortainerTeamMembershipSchema).array()),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['templates'],
      summary: 'List available templates',
      description: 'List available templates.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .output(TemplatesListResponseSchema),
  postTemplatesIdFile: oc
    .route({
      method: 'POST',
      path: '/templates/{id}/file',
      tags: ['templates'],
      summary: "Get a template's file",
      description: "Get a template's file\n**Access policy**: authenticated",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TemplatesFileResponseSchema),
  getTemplatesHelm: oc
    .route({
      method: 'GET',
      path: '/templates/helm',
      tags: ['helm'],
      summary: 'Search Helm Charts',
      description: '**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(type({ repo: type('string'), 'chart?': type('string'), 'useCache?': type('string') }))
    .output(type('string')),
  getTemplatesHelmCommand: oc
    .route({
      method: 'GET',
      path: '/templates/helm/{command}',
      tags: ['helm'],
      summary: 'Show Helm Chart Information',
      description:
        '**Access policy**: authenticated\n`repo` may be omitted when `chart` is a self-contained "oci://host/path" reference.',
      successDescription: 'Success',
    })
    .input(
      type({
        command: type('string'),
        'repo?': type('string'),
        chart: type('string'),
        'version?': type('string'),
      }),
    ),
  postUploadTlsCertificate: oc
    .route({
      method: 'POST',
      path: '/upload/tls/{certificate}',
      tags: ['upload'],
      summary: 'Upload TLS files',
      description:
        'Use this environment(endpoint) to upload TLS files.\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ certificate: type("'ca' | 'cert' | 'key'") })),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['users'],
      summary: 'List users',
      description:
        'List Portainer users.\nNon-administrator users will only be able to list other non-administrator user accounts.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        'environmentId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PortainerUserSchema).array()),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['users'],
      summary: 'Create a new user',
      description:
        'Create a new Portainer user.\nOnly administrators can create users.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(UsersUserCreatePayloadSchema)
    .output(PortainerUserSchema),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['users'],
      summary: 'Inspect a user',
      description:
        'Retrieve details about a user.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerUserSchema),
  putUsersId: oc
    .route({
      method: 'PUT',
      path: '/users/{id}',
      tags: ['users'],
      summary: 'Update a user',
      description:
        'Update user details. A regular user account can only update his details.\nA regular user account cannot change their username or role.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        NewPassword: type('string'),
        Password: type('string'),
        Role: type('1 | 2').describe(
          'User role (1 for administrator account and 2 for regular account)',
        ),
        'Theme?': UsersThemePayloadSchema,
        UseCache: type('boolean'),
        Username: type('string'),
      }),
    )
    .output(PortainerUserSchema),
  deleteUsersId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}',
      tags: ['users'],
      summary: 'Remove a user',
      description: 'Remove a user.\n**Access policy**: administrator',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getUsersIdEffectiveAccess: oc
    .route({
      method: 'GET',
      path: '/users/{id}/effective-access',
      tags: ['users'],
      summary: "Inspect a user's effective access on every environment",
      description:
        'Returns the resolved role for each environment the user can access,\nfollowing the policy precedence used by the access viewer\n(user-endpoint, user-group, team-endpoint, team-group).\nEnvironments where the user has no role are omitted.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsersEffectiveAccessEntrySchema).array()),
  getUsersIdHelmRepositories: oc
    .route({
      method: 'GET',
      path: '/users/{id}/helm/repositories',
      tags: ['helm'],
      summary: 'List a users helm repositories',
      description: 'Inspect a user helm repositories.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UsersHelmUserRepositoryResponseSchema),
  postUsersIdHelmRepositories: oc
    .route({
      method: 'POST',
      path: '/users/{id}/helm/repositories',
      tags: ['helm'],
      summary: 'Create a user helm repository',
      description: 'Create a user helm repository.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'url?': type('string'),
      }),
    )
    .output(PortainerHelmUserRepositorySchema),
  deleteUsersIdHelmRepositoriesRepositoryID: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/helm/repositories/{repositoryID}',
      tags: ['helm'],
      summary: 'Delete a users helm repositoryies',
      description: '**Access policy**: authenticated',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repositoryID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getUsersIdMemberships: oc
    .route({
      method: 'GET',
      path: '/users/{id}/memberships',
      tags: ['users'],
      summary: 'Inspect a user memberships',
      description: 'Inspect a user memberships.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortainerTeamMembershipSchema),
  putUsersIdPasswd: oc
    .route({
      method: 'PUT',
      path: '/users/{id}/passwd',
      tags: ['users'],
      summary: 'Update password for a user',
      description: 'Update password for the specified user.\n**Access policy**: authenticated',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        NewPassword: type('string').describe('New Password'),
        Password: type('string').describe('Current Password'),
      }),
    ),
  getUsersIdTokens: oc
    .route({
      method: 'GET',
      path: '/users/{id}/tokens',
      tags: ['users'],
      summary: 'Get all API keys for a user',
      description:
        'Gets all API keys for a user.\nOnly the calling user or admin can retrieve api-keys.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PortainerAPIKeySchema).array()),
  postUsersIdTokens: oc
    .route({
      method: 'POST',
      path: '/users/{id}/tokens',
      tags: ['users'],
      summary: 'Generate an API key for a user',
      description:
        'Generates an API key for a user.\nOnly the calling user can generate a token for themselves.\nPassword is required only for internal authentication.\n**Access policy**: restricted',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        description: type('string'),
        password: type('string'),
      }),
    )
    .output(UsersAccessTokenResponseSchema),
  deleteUsersIdTokensKeyID: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/tokens/{keyID}',
      tags: ['users'],
      summary: 'Remove an api-key associated to a user',
      description:
        'Remove an api-key associated to a user..\nOnly the calling user or admin can remove api-key.\n**Access policy**: authenticated',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        keyID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getUsersAdminCheck: oc.route({
    method: 'GET',
    path: '/users/admin/check',
    tags: ['users'],
    summary: 'Check administrator account existence',
    description:
      'Check if an administrator account exists in the database.\n**Access policy**: public',
    successStatus: 204,
    successDescription: 'Success',
  }),
  postUsersAdminInit: oc
    .route({
      method: 'POST',
      path: '/users/admin/init',
      tags: ['users'],
      summary: 'Initialize administrator account',
      description:
        "Initialize the 'admin' user account.\n**Access policy**: public (requires the X-Setup-Token header on an uninitialized instance unless --no-setup-token is set)",
      successDescription: 'Success',
    })
    .input(UsersAdminInitPayloadSchema)
    .output(PortainerUserSchema),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['users'],
      summary: 'Inspect the current user user',
      description:
        'Retrieve details about the current  user.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .output(PortainerUserSchema),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['webhooks'],
      summary: 'List webhooks',
      description: '**Access policy**: authenticated',
    })
    .input(type({ 'filters?': type('string') }))
    .output(type(PortainerWebhookSchema).array()),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['webhooks'],
      summary: 'Create a webhook',
      description: '**Access policy**: authenticated',
    })
    .input(WebhooksWebhookCreatePayloadSchema)
    .output(PortainerWebhookSchema),
  postWebhooksId: oc
    .route({
      method: 'POST',
      path: '/webhooks/{id}',
      tags: ['webhooks'],
      summary: 'Execute a webhook',
      description:
        'Acts on a passed in token UUID to restart the docker service\n**Access policy**: public',
      successStatus: 202,
      successDescription: 'Webhook executed',
    })
    .input(type({ id: type('string') })),
  putWebhooksId: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{id}',
      tags: ['webhooks'],
      summary: 'Update a webhook',
      description: '**Access policy**: authenticated',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'RegistryID?': type('number.integer'),
      }),
    )
    .output(PortainerWebhookSchema),
  deleteWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{id}',
      tags: ['webhooks'],
      summary: 'Delete a webhook',
      description: '**Access policy**: authenticated',
      successStatus: 202,
      successDescription: 'Webhook deleted',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getWebsocketAttach: oc
    .route({
      method: 'GET',
      path: '/websocket/attach',
      tags: ['websocket'],
      summary: 'Attach a websocket',
      description:
        'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan AttachStart operation HTTP request will be created and hijacked.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'nodeName?': type('string'),
      }),
    ),
  getWebsocketExec: oc
    .route({
      method: 'GET',
      path: '/websocket/exec',
      tags: ['websocket'],
      summary: 'Execute a websocket',
      description:
        'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan ExecStart operation HTTP request will be created and hijacked.',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'nodeName?': type('string'),
      }),
    ),
  getWebsocketKubernetesShell: oc
    .route({
      method: 'GET',
      path: '/websocket/kubernetes-shell',
      tags: ['websocket'],
      summary: 'Execute a websocket on kubectl shell pod',
      description:
        'The request will be upgraded to the websocket protocol. The request will proxy input from the client to the pod via long-lived websocket connection.\n**Access policy**: authenticated',
      successDescription: 'Success',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getWebsocketPod: oc
    .route({
      method: 'GET',
      path: '/websocket/pod',
      tags: ['websocket'],
      summary: 'Execute a websocket on pod',
      description:
        'The request will be upgraded to the websocket protocol.\n**Access policy**: authenticated',
    })
    .input(
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: type('string'),
        podName: type('string'),
        containerName: type('string'),
        command: type('string'),
      }),
    ),
}
