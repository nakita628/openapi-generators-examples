import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AuditLogWithCursorSchema,
  AutoDeploySchema,
  BackgroundWorkerDetailsPATCHSchema,
  BlueprintWithCursorSchema,
  BuildFilterSchema,
  CidrBlockAndDescriptionSchema,
  CronJobDetailsPATCHSchema,
  CronJobRunSchema,
  CustomDomainSchema,
  CustomDomainWithCursorSchema,
  DedicatedIPPOSTSchema,
  DedicatedIPSchema,
  DeployListSchema,
  DeployModeSchema,
  DeploySchema,
  DeployStatusSchema,
  DiskSnapshotSchema,
  DiskWithCursorSchema,
  EnvGroupMetaSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupSchema,
  EnvVarSchema,
  EnvVarWithCursorSchema,
  EnvironmentPOSTInputSchema,
  EnvironmentSchema,
  EnvironmentWithCursorSchema,
  ExecutionWithCursorSchema,
  FlowRunWithCursorSchema,
  FlowWithCursorSchema,
  HeaderSchema,
  HeaderWithCursorSchema,
  ImageSchema,
  InstanceIdSchema,
  JobWithCursorSchema,
  KeyValueConnectionInfoSchema,
  KeyValueDetailSchema,
  KeyValuePOSTInputSchema,
  KeyValuePlanSchema,
  KeyValueWithCursorSchema,
  MaxmemoryPolicySchema,
  NetworkIsolationEnabledSchema,
  NotificationOverrideWithCursorSchema,
  OutboundIpsSchema,
  OwnerSchema,
  OwnerWithCursorSchema,
  PersistenceModeSchema,
  PlanSchema,
  PostgresConnectionInfoSchema,
  PostgresDetailSchema,
  PostgresPOSTInputSchema,
  PostgresWithCursorSchema,
  PrivateServiceDetailsPATCHSchema,
  ProjectPOSTInputSchema,
  ProjectSchema,
  ProjectWithCursorSchema,
  ProtectedStatusSchema,
  ReadReplicasInputSchema,
  RedisConnectionInfoSchema,
  RedisDetailSchema,
  RedisPOSTInputSchema,
  RedisPlanSchema,
  RedisWithCursorSchema,
  RegionSchema,
  RegistryCredentialRegistrySchema,
  RegistryCredentialSchema,
  RouteSchema,
  RouteTypeSchema,
  RouteWithCursorSchema,
  SandboxBuildWithCursorSchema,
  SandboxGroupWithCursorSchema,
  SandboxSnapshotWithCursorSchema,
  SandboxWithCursorSchema,
  SecretFileSchema,
  SecretFileWithCursorSchema,
  ServiceAndDeploySchema,
  ServiceEventWithCursorSchema,
  ServiceInstanceSchema,
  ServiceListSchema,
  ServicePOSTSchema,
  ServiceRuntimeSchema,
  ServiceSchema,
  ServiceTypeSchema,
  StaticSiteDetailsPATCHSchema,
  SyncWithCursorSchema,
  TaskRunWithCursorSchema,
  TaskWithCursorSchema,
  TeamMemberRoleSchema,
  TeamMemberSchema,
  TeamMembersSchema,
  UserSchema,
  WebServiceDetailsPATCHSchema,
  WebhookEventWithCursorSchema,
  WebhookWithCursorSchema,
  WorkflowVersionWithCursorSchema,
  WorkflowWithCursorSchema,
} from './components'

export const contract = {
  getBlueprints: oc
    .route({
      method: 'GET',
      path: '/blueprints',
      tags: ['Blueprints'],
      summary: 'List Blueprints',
      description:
        'List Blueprints for the specified workspaces. If no workspaces are provided, returns all Blueprints the API key has access to.\n',
    })
    .input(
      type({
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(BlueprintWithCursorSchema).array()),
  postBlueprintsValidate: oc
    .route({
      method: 'POST',
      path: '/blueprints/validate',
      tags: ['Blueprints'],
      summary: 'Validate Blueprint',
      description:
        'Validate a `render.yaml` Blueprint file without creating or modifying any resources. This endpoint checks the syntax and structure of the Blueprint, validates that all required fields are present, and returns a plan indicating the resources that would be created.\n\nRequests to this endpoint use `Content-Type: multipart/form-data`. The request body (including the Blueprint file) cannot exceed 10MB in size.\n',
      successDescription: 'Validation complete',
    })
    .output(
      type({
        valid: type('boolean').describe(
          'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
        ),
        'errors?': type(
          type({
            'path?': type('string').describe(
              'The path to the field with the error (e.g., `services[0].plan`)',
            ),
            error: type('string').describe('The error message'),
            'line?': type('number.integer').describe(
              'The line number in the YAML file (1-indexed)',
            ),
            'column?': type('number.integer').describe(
              'The column number in the YAML file (1-indexed)',
            ),
          }),
        )
          .array()
          .describe('A list of validation errors. Only present if `valid` is `false`.'),
        'plan?': type({
          'services?': type('string[]').describe(
            'The names of services that would be created as part of the Blueprint.',
          ),
          'databases?': type('string[]').describe(
            'The names of Render Postgres databases that would be created as part of the Blueprint.',
          ),
          'keyValue?': type('string[]').describe(
            'The names of Render Key Value instances that would be created as part of the Blueprint.',
          ),
          'envGroups?': type('string[]').describe(
            'The names of environment groups that would be created as part of the Blueprint.',
          ),
          'workflows?': type('string[]').describe(
            'The names of workflows that would be created as part of the Blueprint.',
          ),
          'totalActions?': type('number.integer').describe(
            'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
          ),
        }).describe(
          'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
        ),
      }),
    ),
  deleteOwnersOwnerIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/owners/{ownerId}/members/{userId}',
      tags: ['Workspaces'],
      summary: 'Remove workspace member',
      description: 'Remove a user from the specified workspace.\n',
      successStatus: 204,
    })
    .input(type({ ownerId: type('string'), userId: type('string').and(/^usr-[0-9a-v]{20}$/) })),
  patchOwnersOwnerIdMembersUserId: oc
    .route({
      method: 'PATCH',
      path: '/owners/{ownerId}/members/{userId}',
      tags: ['Workspaces'],
      summary: 'Update workspace member role',
      description: 'Update the role of an existing workspace member.\n',
    })
    .input(
      type({
        ownerId: type('string'),
        userId: type('string').and(/^usr-[0-9a-v]{20}$/),
        role: TeamMemberRoleSchema,
      }),
    )
    .output(TeamMemberSchema),
  getBlueprintsBlueprintId: oc
    .route({
      method: 'GET',
      path: '/blueprints/{blueprintId}',
      tags: ['Blueprints'],
      summary: 'Retrieve Blueprint',
      description: 'Retrieve the Blueprint with the provided ID.\n',
    })
    .input(type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) }))
    .output(
      type({
        id: Paths1blueprints1BlueprintIdParameters0Schema,
        ownerId: type('string').describe('ID of the workspace that owns this Blueprint.'),
        name: 'string',
        status: type("'created' | 'paused' | 'in_sync' | 'syncing' | 'error'").describe(
          'A Blueprint has status `created` until its first Sync is approved.',
        ),
        autoSync:
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
        repo: 'string',
        branch: 'string',
        path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
        'lastSync?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        resources: type(
          type({
            id: 'string',
            name: 'string',
            type: type(
              "'static_site' | 'web_service' | 'private_service' | 'background_worker' | 'cron_job' | 'redis' | 'key_value' | 'postgres' | 'environment_group' | 'build_source' | 'workflow'",
            ).describe('type of the resource (ex. web_service or postgres)'),
          }),
        ).array(),
      }),
    ),
  deleteBlueprintsBlueprintId: oc
    .route({
      method: 'DELETE',
      path: '/blueprints/{blueprintId}',
      tags: ['Blueprints'],
      summary: 'Disconnect Blueprint',
      description:
        'Disconnect the Blueprint with the provided ID.\n\nDisconnecting a Blueprint stops automatic resource syncing via the associated `render.yaml` file. It does not _delete_ any services or other resources that were managed by the blueprint.\n',
      successStatus: 204,
      successDescription: 'Blueprint disconnected',
    })
    .input(type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) })),
  patchBlueprintsBlueprintId: oc
    .route({
      method: 'PATCH',
      path: '/blueprints/{blueprintId}',
      tags: ['Blueprints'],
      summary: 'Update Blueprint',
      description: 'Update the Blueprint with the provided ID.\n',
      successDescription: 'Updated',
    })
    .input(
      type({
        blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/),
        'name?': type('string'),
        'autoSync?': type('boolean').describe(
          'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
        ),
        'path?': type('string').describe('Path to the Blueprint file in the repository'),
        'branch?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
          ),
      }),
    )
    .output(
      type({
        id: Paths1blueprints1BlueprintIdParameters0Schema,
        ownerId: type('string').describe('ID of the workspace that owns this Blueprint.'),
        name: 'string',
        status:
          Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        autoSync:
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
        repo: 'string',
        branch: 'string',
        path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
        'lastSync?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getBlueprintsBlueprintIdSyncs: oc
    .route({
      method: 'GET',
      path: '/blueprints/{blueprintId}/syncs',
      tags: ['Blueprints'],
      summary: 'List Blueprint syncs',
      description:
        'List syncs for the Blueprint with the provided ID.\nSyncs that are planned but not yet approved (in the `created` state) are not included.\n',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(SyncWithCursorSchema).array()),
  getDedicatedIps: oc
    .route({
      method: 'GET',
      path: '/dedicated-ips',
      tags: ['Dedicated IPs'],
      summary: 'List dedicated IPs',
      description: 'List dedicated IP sets for a workspace.\n',
    })
    .input(type({ ownerId: type('string'), 'environmentId?': type('string') }))
    .output(type(DedicatedIPSchema).array()),
  postDedicatedIps: oc
    .route({
      method: 'POST',
      path: '/dedicated-ips',
      tags: ['Dedicated IPs'],
      summary: 'Create dedicated IP set',
      description:
        'Create a dedicated IP set. Provisioning an IP set is asynchronous. The response returns immediately with `status: CREATING` and `ips: []`. When provisioning completes, status changes to `RUNNING` and `ips` contains your assigned addresses.\n\nIf `environmentIds` is omitted or empty, this IP set applies to all services in the workspace in the selected region. Otherwise, it applies only to services in the listed environments in that region.\n',
      successStatus: 201,
    })
    .input(DedicatedIPPOSTSchema)
    .output(DedicatedIPSchema),
  getDedicatedIpsDedicatedIpId: oc
    .route({
      method: 'GET',
      path: '/dedicated-ips/{dedicatedIpId}',
      tags: ['Dedicated IPs'],
      summary: 'Retrieve dedicated IP set',
      description: 'Retrieve the dedicated IP set with the provided ID.',
    })
    .input(type({ dedicatedIpId: type('string') }))
    .output(DedicatedIPSchema),
  deleteDedicatedIpsDedicatedIpId: oc
    .route({
      method: 'DELETE',
      path: '/dedicated-ips/{dedicatedIpId}',
      tags: ['Dedicated IPs'],
      summary: 'Delete dedicated IP set',
      description: 'Delete the dedicated IP set with the provided ID.\n',
      successStatus: 204,
      successDescription: 'Dedicated IP deleted',
    })
    .input(type({ dedicatedIpId: type('string') })),
  patchDedicatedIpsDedicatedIpId: oc
    .route({
      method: 'PATCH',
      path: '/dedicated-ips/{dedicatedIpId}',
      tags: ['Dedicated IPs'],
      summary: 'Update dedicated IP set',
      description:
        'Update the dedicated IP set with the provided ID. All fields are optional. Omitted fields are left unchanged. To switch from environment-scoped to workspace-scoped, provide `environmentIds: []`.\n',
    })
    .input(
      type({
        dedicatedIpId: type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'environmentIds?': type('string[]'),
      }),
    )
    .output(DedicatedIPSchema),
  getDisks: oc
    .route({
      method: 'GET',
      path: '/disks',
      tags: ['Disks'],
      summary: 'List disks',
      description:
        'List persistent disks matching the provided filters. If no filters are provided, returns all disks you have permissions to view.\n',
    })
    .input(
      type({
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'diskId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(Paths1disks1DiskIdParameters0Schema).array(),
        ),
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'serviceId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(DiskWithCursorSchema).array()),
  postDisks: oc
    .route({
      method: 'POST',
      path: '/disks',
      tags: ['Disks'],
      summary: 'Add disk',
      description:
        'Attach a persistent disk to a web service, private service, or background worker.\n\nThe service must be redeployed for the disk to be attached.\n',
      successStatus: 201,
    })
    .input(
      type({ name: 'string', sizeGB: 'number.integer', mountPath: 'string', serviceId: 'string' }),
    )
    .output(
      type({
        id: Paths1disks1DiskIdParameters0Schema,
        name: 'string',
        sizeGB: 'number.integer',
        mountPath: 'string',
        'serviceId?': 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getDisksDiskId: oc
    .route({
      method: 'GET',
      path: '/disks/{diskId}',
      tags: ['Disks'],
      summary: 'Retrieve disk',
      description: 'Retrieve the persistent disk with the provided ID.\n',
    })
    .input(type({ diskId: type('string').and(/^dsk-[0-9a-z]{20}$/) }))
    .output(Paths1disksPostResponses201ContentApplication1jsonSchema),
  deleteDisksDiskId: oc
    .route({
      method: 'DELETE',
      path: '/disks/{diskId}',
      tags: ['Disks'],
      summary: 'Delete disk',
      description:
        "Delete a persistent disk attached to a service.\n\n**All data on the disk will be lost.** The disk's associated service will immediately lose access to it.\n",
      successStatus: 204,
      successDescription: 'Disk deleted',
    })
    .input(type({ diskId: type('string').and(/^dsk-[0-9a-z]{20}$/) })),
  patchDisksDiskId: oc
    .route({
      method: 'PATCH',
      path: '/disks/{diskId}',
      tags: ['Disks'],
      summary: 'Update disk',
      description:
        "Update the persistent disk with the provided ID.\n\nThe disk's associated service must be deployed and active for updates to take effect.\n\nWhen resizing a disk, the new size must be greater than the current size.\n",
      successDescription: 'Updated',
    })
    .input(
      type({
        diskId: type('string').and(/^dsk-[0-9a-z]{20}$/),
        'name?': type('string'),
        'sizeGB?': type('number.integer'),
        'mountPath?': type('string'),
      }),
    )
    .output(Paths1disksPostResponses201ContentApplication1jsonSchema),
  getDisksDiskIdSnapshots: oc
    .route({
      method: 'GET',
      path: '/disks/{diskId}/snapshots',
      tags: ['Disks'],
      summary: 'List snapshots',
      description:
        "List snapshots for the persistent disk with the provided ID. Each snapshot is a point-in-time copy of the disk's data.\n",
      successStatus: 201,
    })
    .input(type({ diskId: type('string') }))
    .output(type(DiskSnapshotSchema).array()),
  postDisksDiskIdSnapshotsRestore: oc
    .route({
      method: 'POST',
      path: '/disks/{diskId}/snapshots/restore',
      tags: ['Disks'],
      summary: 'Restore snapshot',
      description:
        'Restore a persistent disk to an available snapshot.\n\n**This operation is irreversible.** It will overwrite the current disk data. It might also trigger a service deploy.\n\nSnapshot keys returned from the [List snapshots](https://api-docs.render.com/reference/list-snapshots) endpoint expire after 24 hours. If a snapshot key has expired, query the endpoint again for a new key.\n',
      successDescription: 'Restored',
    })
    .input(
      type({
        diskId: type('string'),
        snapshotKey: type('string'),
        'instanceId?': InstanceIdSchema,
      }),
    )
    .output(Paths1disksPostResponses201ContentApplication1jsonSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'Get the authenticated user',
      description: 'Retrieve the user associated with the provided API key.\n',
    })
    .output(UserSchema),
  getOwners: oc
    .route({
      method: 'GET',
      path: '/owners',
      tags: ['Workspaces'],
      summary: 'List workspaces',
      description:
        'List the workspaces that your API key has access to, optionally filtered by name or owner email address.\n',
    })
    .input(
      type({
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'email?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(OwnerWithCursorSchema).array()),
  getOwnersOwnerId: oc
    .route({
      method: 'GET',
      path: '/owners/{ownerId}',
      tags: ['Workspaces'],
      summary: 'Retrieve workspace',
      description:
        "Retrieve the workspace with the provided ID.\n\nWorkspace IDs start with `tea-`. If you provide a user ID (starts with `own-`), this endpoint returns the user's default workspace.\n",
    })
    .input(type({ ownerId: type('string') }))
    .output(OwnerSchema),
  getOwnersOwnerIdMembers: oc
    .route({
      method: 'GET',
      path: '/owners/{ownerId}/members',
      tags: ['Workspaces'],
      summary: 'List workspace members',
      description: 'Retrieves the list of users belonging to the workspace with the provided ID.\n',
    })
    .input(type({ ownerId: type('string') }))
    .output(TeamMembersSchema),
  getOwnersOwnerIdAuditLogs: oc
    .route({
      method: 'GET',
      path: '/owners/{ownerId}/audit-logs',
      tags: ['Audit Logs'],
      summary: 'List workspace audit logs',
      description:
        'Retrieve audit logs for a specific workspace with optional filtering and pagination.\n',
    })
    .input(
      type({
        ownerId: type('string'),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(AuditLogWithCursorSchema).array()),
  getOrganizationsOrgIdAuditLogs: oc
    .route({
      method: 'GET',
      path: '/organizations/{orgId}/audit-logs',
      tags: ['Audit Logs'],
      summary: 'List organization audit logs',
      description:
        'Retrieve audit logs for a specific organization with optional filtering and pagination.\n',
    })
    .input(
      type({
        orgId: type('string'),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(AuditLogWithCursorSchema).array()),
  getNotificationSettingsOwnersOwnerId: oc
    .route({
      method: 'GET',
      path: '/notification-settings/owners/{ownerId}',
      tags: ['Notification Settings'],
      summary: 'Retrieve notification settings',
      description:
        'Retrieve notification settings for the owner with the provided ID.\n\nNote that you provide an owner ID to this endpoint, not the ID for a particular resource.\n',
    })
    .input(type({ ownerId: type('string') }))
    .output(
      type({
        ownerId: 'string',
        slackEnabled: 'boolean',
        emailEnabled: 'boolean',
        previewNotificationsEnabled: 'boolean',
        notificationsToSend:
          Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
      }),
    ),
  patchNotificationSettingsOwnersOwnerId: oc
    .route({
      method: 'PATCH',
      path: '/notification-settings/owners/{ownerId}',
      tags: ['Notification Settings'],
      summary: 'Update notification settings',
      description: 'Update notification settings for the owner with the provided ID.\n',
    })
    .input(
      type({
        ownerId: type('string'),
        'emailEnabled?': type('boolean'),
        'previewNotificationsEnabled?': type('boolean'),
        'notificationsToSend?': type("'none' | 'failure' | 'all'"),
      }),
    )
    .output(Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema),
  getNotificationSettingsOverrides: oc
    .route({
      method: 'GET',
      path: '/notification-settings/overrides',
      tags: ['Notification Settings'],
      summary: 'List notification overrides',
      description:
        'List notification overrides matching the provided filters. If no filters are provided, returns all notification overrides for all workspaces the user belongs to.\n',
    })
    .input(
      type({
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'serviceId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(NotificationOverrideWithCursorSchema).array()),
  getNotificationSettingsOverridesServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/notification-settings/overrides/services/{serviceId}',
      tags: ['Notification Settings'],
      summary: 'Retrieve notification override',
      description:
        'Retrieve the notification override for the service with the provided ID.\n\nNote that you provide a service ID to this endpoint, not the ID for a particular override.\n',
    })
    .input(type({ serviceId: type('string') }))
    .output(
      type({
        serviceId: 'string',
        previewNotificationsEnabled:
          Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
        notificationsToSend:
          Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
      }),
    ),
  patchNotificationSettingsOverridesServicesServiceId: oc
    .route({
      method: 'PATCH',
      path: '/notification-settings/overrides/services/{serviceId}',
      tags: ['Notification Settings'],
      summary: 'Update notification override',
      description: 'Update the notification override for the service with the provided ID.\n',
    })
    .input(
      type({
        serviceId: type('string'),
        'previewNotificationsEnabled?': type("'default' | 'false' | 'true'"),
        'notificationsToSend?': type("'default' | 'none' | 'failure' | 'all'"),
      }),
    )
    .output(
      Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
    ),
  getRegistrycredentials: oc
    .route({
      method: 'GET',
      path: '/registrycredentials',
      tags: ['Registry Credentials'],
      summary: 'List registry credentials',
      description:
        'List registry credentials matching the provided filters. If no filters are provided, returns all registry credentials you have permissions to view.\n',
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'username?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'type?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegistryCredentialRegistrySchema).array(),
          ),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(RegistryCredentialSchema).array()),
  postRegistrycredentials: oc
    .route({
      method: 'POST',
      path: '/registrycredentials',
      tags: ['Registry Credentials'],
      summary: 'Create registry credential',
      description: 'Create a new registry credential.',
    })
    .input(
      type({
        registry: RegistryCredentialRegistrySchema,
        name: 'string',
        username: 'string',
        authToken: 'string',
        ownerId: 'string',
      }),
    )
    .output(RegistryCredentialSchema),
  getRegistrycredentialsRegistryCredentialId: oc
    .route({
      method: 'GET',
      path: '/registrycredentials/{registryCredentialId}',
      tags: ['Registry Credentials'],
      summary: 'Retrieve registry credential',
      description: 'Retrieve the registry credential with the provided ID.',
    })
    .input(type({ registryCredentialId: type('string') }))
    .output(RegistryCredentialSchema),
  deleteRegistrycredentialsRegistryCredentialId: oc
    .route({
      method: 'DELETE',
      path: '/registrycredentials/{registryCredentialId}',
      tags: ['Registry Credentials'],
      summary: 'Delete registry credential',
      description: 'Delete the registry credential with the provided ID.',
      successStatus: 204,
      successDescription: 'Registry credential deleted',
    })
    .input(type({ registryCredentialId: type('string') })),
  patchRegistrycredentialsRegistryCredentialId: oc
    .route({
      method: 'PATCH',
      path: '/registrycredentials/{registryCredentialId}',
      tags: ['Registry Credentials'],
      summary: 'Update registry credential',
      description:
        'Update the registry credential with the provided ID. Services that use this credential must be redeployed to use updated values.',
    })
    .input(
      type({
        registryCredentialId: type('string'),
        registry: RegistryCredentialRegistrySchema,
        name: type('string'),
        username: type('string'),
        authToken: type('string'),
      }),
    )
    .output(RegistryCredentialSchema),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services',
      tags: ['Services'],
      summary: 'List services',
      description:
        'List services matching the provided filters. If no filters are provided, returns all services you have permissions to view.\n',
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'type?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ServiceTypeSchema).array(),
          ),
        ),
        'environmentId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'env?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ServiceRuntimeSchema).array(),
          ),
        ),
        'region?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ),
        'suspended?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'suspended' | 'not_suspended'").array(),
          ),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'includePreviews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(ServiceListSchema),
  postServices: oc
    .route({
      method: 'POST',
      path: '/services',
      tags: ['Services'],
      summary: 'Create service',
      description:
        'Creates a new Render service in the specified workspace with the specified configuration.\n\n400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed\nBuild Source in a different region than the service.\n',
      successStatus: 201,
    })
    .input(ServicePOSTSchema)
    .output(ServiceAndDeploySchema),
  getServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}',
      tags: ['Services'],
      summary: 'Retrieve service',
      description: 'Retrieve the service with the provided ID.\n',
    })
    .input(type({ serviceId: type('string') }))
    .output(ServiceSchema),
  deleteServicesServiceId: oc
    .route({
      method: 'DELETE',
      path: '/services/{serviceId}',
      tags: ['Services'],
      summary: 'Delete service',
      description: 'Delete the service with the provided ID.\n',
      successStatus: 204,
      successDescription: 'Service deleted',
    })
    .input(type({ serviceId: type('string') })),
  patchServicesServiceId: oc
    .route({
      method: 'PATCH',
      path: '/services/{serviceId}',
      tags: ['Services'],
      summary: 'Update service',
      description:
        'Update the service with the provided ID.\n\n400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed\nBuild Source in a different region than the service.\n',
    })
    .input(
      type({
        serviceId: type('string'),
        'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
          'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
        ),
        'autoDeploy?': AutoDeploySchema,
        'autoDeployTrigger?': ServicePOSTPropertiesAutoDeployTriggerSchema,
        'repo?': type('string'),
        'branch?': type('string'),
        'image?': ImageSchema,
        'name?': type('string'),
        'buildFilter?': BuildFilterSchema,
        'rootDir?': type('string'),
        'serviceDetails?': type(
          type(
            type(type(StaticSiteDetailsPATCHSchema).or(WebServiceDetailsPATCHSchema)).or(
              PrivateServiceDetailsPATCHSchema,
            ),
          ).or(BackgroundWorkerDetailsPATCHSchema),
        ).or(CronJobDetailsPATCHSchema),
      }),
    )
    .output(ServiceSchema),
  postServicesServiceIdCachePurge: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/cache/purge',
      tags: ['Services'],
      summary: 'Purge Web Service Cache',
      description: 'Trigger cache purge for the web service if caching is enabled.\n',
      successStatus: 202,
      successDescription: 'Cache purge request accepted',
    })
    .input(type({ serviceId: type('string') })),
  getServicesServiceIdDeploys: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/deploys',
      tags: ['Deploys'],
      summary: 'List deploys',
      description:
        'List deploys matching the provided filters. If no filters are provided, all deploys for the service are returned.\n',
    })
    .input(
      type({
        serviceId: type('string'),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DeployStatusSchema).array(),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(DeployListSchema),
  postServicesServiceIdDeploys: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/deploys',
      tags: ['Deploys'],
      summary: 'Trigger deploy',
      description: 'Trigger a deploy for the service with the provided ID.\n',
      successStatus: 201,
    })
    .input(
      type({
        serviceId: type('string'),
        'buildId?': type('string').describe(
          'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
        ),
        'clearCache?': type("'clear' | 'do_not_clear'").describe(
          "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
        ),
        'commitId?': type('string').describe(
          "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
        ),
        'imageUrl?': type('string').describe(
          'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
        ),
        'deployMode?': DeployModeSchema,
      }),
    )
    .output(DeploySchema),
  getServicesServiceIdDeploysDeployId: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/deploys/{deployId}',
      tags: ['Deploys'],
      summary: 'Retrieve deploy',
      description: 'Retrieve the details of a particular deploy for a particular service.\n',
    })
    .input(type({ serviceId: type('string'), deployId: type('string') }))
    .output(DeploySchema),
  postServicesServiceIdDeploysDeployIdCancel: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/deploys/{deployId}/cancel',
      tags: ['Deploys'],
      summary: 'Cancel deploy',
      description: 'Cancel an in-progress deploy for a service.\n\nNot supported for cron jobs.\n',
    })
    .input(type({ serviceId: type('string'), deployId: type('string') }))
    .output(DeploySchema),
  postServicesServiceIdRollback: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/rollback',
      tags: ['Deploys'],
      summary: 'Roll back deploy',
      description:
        'Trigger a rollback to a previous deploy of the specified service.\n\nTriggering a rollback with this endpoint does not disable autodeploys for the service. This means an autodeploy might restore changes you had intentionally rolled back.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n',
      successStatus: 201,
    })
    .input(
      type({
        serviceId: type('string'),
        deployId: type('string').describe('The ID of the deploy to roll back to'),
      }),
    )
    .output(DeploySchema),
  getServicesServiceIdEnvVars: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/env-vars',
      tags: ['Services'],
      summary: 'List environment variables',
      description: 'List all environment variables for the service with the provided ID.\n',
    })
    .input(
      type({
        serviceId: type('string'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(EnvVarWithCursorSchema).array()),
  putServicesServiceIdEnvVars: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/env-vars',
      tags: ['Services'],
      summary: 'Update environment variables',
      description:
        'Replace all environment variables for a service with the provided list of environment variables.',
    })
    .input(type({ serviceId: type('string') }))
    .output(type(EnvVarWithCursorSchema).array()),
  getServicesServiceIdEnvVarsEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/env-vars/{envVarKey}',
      tags: ['Services'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable for a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
    })
    .input(type({ serviceId: type('string'), envVarKey: type('string') }))
    .output(EnvVarSchema),
  putServicesServiceIdEnvVarsEnvVarKey: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/env-vars/{envVarKey}',
      tags: ['Services'],
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable for a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
    })
    .input(type({ serviceId: type('string'), envVarKey: type('string') }))
    .output(EnvVarSchema),
  deleteServicesServiceIdEnvVarsEnvVarKey: oc
    .route({
      method: 'DELETE',
      path: '/services/{serviceId}/env-vars/{envVarKey}',
      tags: ['Services'],
      summary: 'Delete environment variable',
      description:
        'Delete a particular environment variable from a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
      successStatus: 204,
      successDescription: 'Environment variable deleted',
    })
    .input(type({ serviceId: type('string'), envVarKey: type('string') })),
  getServicesServiceIdSecretFiles: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/secret-files',
      tags: ['Services'],
      summary: 'List secret files',
      description: 'List all secret files for the service with the provided ID.\n',
    })
    .input(
      type({
        serviceId: type('string'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(SecretFileWithCursorSchema).array()),
  putServicesServiceIdSecretFiles: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/secret-files',
      tags: ['Services'],
      summary: 'Update secret files',
      description:
        "Replace all secret files for a service with the provided list of secret files.\n\n**Any of the service's existing secret files not included in this request will be deleted.**\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n",
    })
    .input(type({ serviceId: type('string') }))
    .output(type(SecretFileWithCursorSchema).array()),
  getServicesServiceIdSecretFilesEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/secret-files/{envVarKey}',
      tags: ['Services'],
      summary: 'Retrieve secret file',
      description:
        'Retrieve a particular secret file for a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
    })
    .input(type({ serviceId: type('string'), envVarKey: type('string') }))
    .output(SecretFileSchema),
  putServicesServiceIdSecretFilesEnvVarKey: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/secret-files/{envVarKey}',
      tags: ['Services'],
      summary: 'Add or update secret file',
      description:
        'Add or update a particular secret file for a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
      successStatus: 201,
    })
    .input(
      type({ serviceId: type('string'), envVarKey: type('string'), 'content?': type('string') }),
    )
    .output(SecretFileSchema),
  deleteServicesServiceIdSecretFilesEnvVarKey: oc
    .route({
      method: 'DELETE',
      path: '/services/{serviceId}/secret-files/{envVarKey}',
      tags: ['Services'],
      summary: 'Delete secret file',
      description:
        'Delete a particular secret file from a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
      successStatus: 204,
      successDescription: 'Secret file deleted',
    })
    .input(type({ serviceId: type('string'), envVarKey: type('string') })),
  getServicesServiceIdEvents: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/events',
      tags: ['Services'],
      summary: 'List events',
      description: 'List recent events that occurred for the service with the provided ID.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        serviceId: type('string'),
        'type?': type.enumerated(
          'artifact_fetch_failed',
          'artifact_source_changed',
          'autoscaling_config_changed',
          'autoscaling_ended',
          'autoscaling_started',
          'branch_deleted',
          'build_ended',
          'build_started',
          'commit_ignored',
          'cron_job_run_ended',
          'cron_job_run_started',
          'deploy_ended',
          'deploy_started',
          'disk_created',
          'disk_updated',
          'disk_deleted',
          'disk_snapshot_restored',
          'service_disk_usage_high',
          'service_disk_usage_recovered',
          'image_pull_failed',
          'initial_deploy_hook_ended',
          'initial_deploy_hook_started',
          'instance_count_changed',
          'job_run_ended',
          'maintenance_mode_enabled',
          'maintenance_mode_uri_updated',
          'maintenance_ended',
          'maintenance_started',
          'pipeline_minutes_exhausted',
          'plan_changed',
          'pre_deploy_ended',
          'pre_deploy_started',
          'server_available',
          'server_failed',
          'server_hardware_failure',
          'server_restarted',
          'service_resumed',
          'service_suspended',
          'suspender_added',
          'suspender_removed',
          'zero_downtime_redeploy_ended',
          'zero_downtime_redeploy_started',
          'auto_deploy_disabled',
          'auto_deploy_enabled',
        ),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(ServiceEventWithCursorSchema).array()),
  getServicesServiceIdHeaders: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/headers',
      tags: ['Services - Headers'],
      summary: 'List header rules',
      description:
        "List a particular service's response header rules that match the provided filters. If no filters are provided, all rules for the service are returned.\n",
    })
    .input(
      type({
        serviceId: type('string'),
        'path?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'value?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(HeaderWithCursorSchema).array()),
  postServicesServiceIdHeaders: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/headers',
      tags: ['Services - Headers'],
      summary: 'Add header rule',
      description: 'Add a response header rule to the service with the provided ID.\n',
      successStatus: 201,
    })
    .input(
      type({
        serviceId: type('string'),
        path: type('string').describe(
          'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
        ),
        name: type('string').describe('Header name'),
        value: type('string').describe('Header value'),
      }),
    )
    .output(type({ 'headers?': HeaderSchema })),
  putServicesServiceIdHeaders: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/headers',
      tags: ['Services - Headers'],
      summary: 'Replace header rules',
      description:
        "Replace all header rules for a particular service with the provided list.\n\n**This deletes all existing header rules for the service that aren't included in the request.**\n",
    })
    .input(type({ serviceId: type('string') }))
    .output(type(HeaderSchema).array()),
  deleteServicesServiceIdHeadersHeaderId: oc
    .route({
      method: 'DELETE',
      path: '/services/{serviceId}/headers/{headerId}',
      tags: ['Services - Headers'],
      summary: 'Delete header rule',
      description: 'Delete a particular response header rule for a particular service.\n',
      successStatus: 204,
      successDescription: 'Header deleted',
    })
    .input(type({ serviceId: type('string'), headerId: type('string') })),
  getServicesServiceIdRoutes: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/routes',
      tags: ['Services - Routes'],
      summary: 'List redirect/rewrite rules',
      description:
        "List a particular service's redirect/rewrite rules that match the provided filters. If no filters are provided, all rules for the service are returned.\n",
    })
    .input(
      type({
        serviceId: type('string'),
        'type?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'redirect' | 'rewrite'").array(),
          ),
        ),
        'source?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'destination?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(RouteWithCursorSchema).array()),
  postServicesServiceIdRoutes: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/routes',
      tags: ['Services - Routes'],
      summary: 'Add redirect/rewrite rules',
      description: 'Add redirect/rewrite rules to the service with the provided ID.\n',
      successStatus: 201,
    })
    .input(
      type({
        serviceId: type('string'),
        type: RouteTypeSchema,
        source: type('string'),
        destination: type('string'),
        'priority?': type('number.integer').describe(
          'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
        ),
      }),
    )
    .output(RouteSchema),
  putServicesServiceIdRoutes: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/routes',
      tags: ['Services - Routes'],
      summary: 'Update redirect/rewrite rules',
      description:
        "Replace all redirect/rewrite rules for a particular service with the provided list.\n\n**This deletes all existing redirect/rewrite rules for the service that aren't included in the request.**\n\nRule priority is assigned according to list order (the first rule in the list has the highest priority).\n",
      successDescription: 'Updated',
    })
    .input(type({ serviceId: type('string') }))
    .output(type(RouteSchema).array()),
  deleteServicesServiceIdRoutesRouteId: oc
    .route({
      method: 'DELETE',
      path: '/services/{serviceId}/routes/{routeId}',
      tags: ['Services - Routes'],
      summary: 'Delete redirect/rewrite rule',
      description: 'Delete a particular redirect/rewrite rule for a particular service.\n',
      successStatus: 204,
      successDescription: 'Route deleted',
    })
    .input(type({ serviceId: type('string'), routeId: type('string') })),
  patchServicesServiceIdRoutesRouteId: oc
    .route({
      method: 'PATCH',
      path: '/services/{serviceId}/routes/{routeId}',
      tags: ['Services - Routes'],
      summary: 'Update redirect/rewrite rule priority',
      description:
        "Update the priority for a particular redirect/rewrite rule.\n\nTo apply redirect/rewrite rules to an incoming request, Render starts from the rule with priority `0` and applies the first encountered rule that matches the request's path (if any).\n\nRender increments the priority of other rules by `1` as necessary to make space for the updated rule.\n",
      successDescription: 'Updated',
    })
    .input(
      type({
        serviceId: type('string'),
        routeId: type('string'),
        priority: type('number.integer').describe(
          'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
        ),
      }),
    )
    .output(type({ 'headers?': RouteSchema })),
  getServicesServiceIdCustomDomains: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/custom-domains',
      tags: ['Custom Domains'],
      summary: 'List custom domains',
      description:
        "List a particular service's custom domains that match the provided filters. If no filters are provided, all custom domains for the service are returned.\n",
    })
    .input(
      type({
        serviceId: type('string'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'domainType?': type("'apex' | 'subdomain'"),
        'verificationStatus?': type("'verified' | 'unverified'"),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(CustomDomainWithCursorSchema).array()),
  postServicesServiceIdCustomDomains: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/custom-domains',
      tags: ['Custom Domains'],
      summary: 'Add custom domain',
      description: 'Add a custom domain to the service with the provided ID.\n',
      successStatus: 201,
    })
    .input(type({ serviceId: type('string'), name: type('string') }))
    .output(type(CustomDomainSchema).array()),
  getServicesServiceIdCustomDomainsCustomDomainNameOrID: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/custom-domains/{customDomainNameOrID}',
      tags: ['Custom Domains'],
      summary: 'Retrieve custom domain',
      description: 'Retrieve a particular custom domain for a particular service.\n',
    })
    .input(type({ serviceId: type('string'), customDomainNameOrID: type('string') }))
    .output(CustomDomainSchema),
  deleteServicesServiceIdCustomDomainsCustomDomainNameOrID: oc
    .route({
      method: 'DELETE',
      path: '/services/{serviceId}/custom-domains/{customDomainNameOrID}',
      tags: ['Custom Domains'],
      summary: 'Delete custom domain',
      description:
        'Delete a custom domain for a service given the service id and custom domain id or name.\n',
      successStatus: 204,
      successDescription: 'Custom domain deleted',
    })
    .input(type({ serviceId: type('string'), customDomainNameOrID: type('string') })),
  postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerify: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/custom-domains/{customDomainNameOrID}/verify',
      tags: ['Custom Domains'],
      summary: 'Verify DNS configuration',
      description: 'Verify the DNS configuration for a custom domain.\n',
      successStatus: 202,
      successDescription: 'Custom domain verification triggered',
    })
    .input(type({ serviceId: type('string'), customDomainNameOrID: type('string') })),
  postServicesServiceIdSuspend: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/suspend',
      tags: ['Services'],
      summary: 'Suspend service',
      description: 'Suspend the service with the provided ID.\n',
      successStatus: 202,
      successDescription: 'Service suspended successfully',
    })
    .input(type({ serviceId: type('string') })),
  postServicesServiceIdResume: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/resume',
      tags: ['Services'],
      summary: 'Resume service',
      description: "Resume the service with the provided ID (if it's currently suspended).\n",
      successStatus: 202,
      successDescription: 'Service resumed successfully',
    })
    .input(type({ serviceId: type('string') })),
  postServicesServiceIdRestart: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/restart',
      tags: ['Services'],
      summary: 'Restart service',
      description: 'Restart the service with the provided ID.\n\nNot supported for cron jobs.\n',
      successDescription: 'Service restarted',
    })
    .input(type({ serviceId: type('string') })),
  postServicesServiceIdScale: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/scale',
      tags: ['Services'],
      summary: 'Scale instance count',
      description:
        '[Scale](https://render.com/docs/scaling#manual-scaling) the service with the provided ID to a fixed number of instances.\n\nRender ignores this value as long as autoscaling is enabled for the service.\n',
      successStatus: 202,
      successDescription: 'Service scaled successfully',
    })
    .input(type({ serviceId: type('string'), numInstances: type('number.integer') })),
  putServicesServiceIdAutoscaling: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/autoscaling',
      tags: ['Services'],
      summary: 'Update autoscaling config',
      description:
        'Update the [autoscaling](https://render.com/docs/scaling#autoscaling) config for the service with the provided ID.\n',
      successDescription: 'Autoscaling configuration updated',
    })
    .input(
      type({
        serviceId: type('string'),
        enabled: type('boolean'),
        min: type('number.integer').describe('The minimum number of instances for the service'),
        max: type('number.integer').describe('The maximum number of instances for the service'),
        criteria: type({
          cpu: type({
            enabled: 'boolean',
            percentage: type('number.integer').describe(
              'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
            ),
          }),
          memory:
            Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
        }),
      }),
    )
    .output(Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema),
  deleteServicesServiceIdAutoscaling: oc
    .route({
      method: 'DELETE',
      path: '/services/{serviceId}/autoscaling',
      tags: ['Services'],
      summary: 'Delete autoscaling config',
      description: 'Delete the autoscaling config for a service given the service id.\n',
      successStatus: 204,
      successDescription: 'Autoscaling config deleted',
    })
    .input(type({ serviceId: type('string') })),
  postServicesServiceIdPreview: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/preview',
      tags: ['Services'],
      summary: 'Create service preview (image-backed)',
      description:
        "Create a preview instance for an image-backed service. The preview uses the settings of the base service (referenced by `serviceId`), except settings overridden via provided parameters.\n\nView all active previews from your service's Previews tab in the Render Dashboard.\n\nNote that you can't create previews for Git-backed services using the Render API.\n",
    })
    .input(
      type({
        serviceId: type('string'),
        imagePath: type('string').describe(
          "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
        ),
        'name?': type('string').describe(
          "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
        ),
        'plan?': PlanSchema,
      }),
    )
    .output(ServiceAndDeploySchema),
  getServicesServiceIdJobs: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/jobs',
      tags: ['One-Off Jobs'],
      summary: 'List jobs',
      description:
        'List jobs for the provided service that match the provided filters. If no filters are provided, all jobs for the service are returned.\n',
    })
    .input(
      type({
        serviceId: type('string'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'status?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pending' | 'running' | 'succeeded' | 'failed' | 'canceled'").array(),
          ),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(JobWithCursorSchema).array()),
  postServicesServiceIdJobs: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/jobs',
      tags: ['One-Off Jobs'],
      summary: 'Create job',
      description:
        'Create a one-off job using the provided service. For details, see [One-Off Jobs](https://render.com/docs/one-off-jobs).\n',
      successStatus: 201,
    })
    .input(
      type({ serviceId: type('string'), startCommand: type('string'), 'planId?': type('string') }),
    )
    .output(
      type({
        id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
        serviceId: 'string',
        startCommand: 'string',
        planId: 'string',
        'status?': Paths1services1ServiceId1jobsGetParameters2SchemaItems,
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getServicesServiceIdJobsJobId: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/jobs/{jobId}',
      tags: ['One-Off Jobs'],
      summary: 'Retrieve job',
      description: 'Retrieve the details of a particular one-off job for a particular service.\n',
    })
    .input(type({ serviceId: type('string'), jobId: type('string').and(/^job-[0-9a-z]{20}$/) }))
    .output(Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema),
  postServicesServiceIdJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/jobs/{jobId}/cancel',
      tags: ['One-Off Jobs'],
      summary: 'Cancel running job',
      description: 'Cancel a particular one-off job for a particular service.\n',
    })
    .input(type({ serviceId: type('string') }))
    .output(Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema),
  getServicesServiceIdInstances: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/instances',
      tags: ['Services'],
      summary: 'List instances',
      description: 'List instances for the provided service.',
    })
    .input(type({ serviceId: type('string') }))
    .output(type(ServiceInstanceSchema).array()),
  getServicesServiceIdOutboundIps: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/outbound-ips',
      tags: ['Services'],
      summary: 'Retrieve service outbound IPs',
      description:
        "Retrieve the IP addresses the service's outbound traffic originates from.\n\nA service uses either a dedicated IP set that applies to it, or the shared Render IPs for its region.\n",
    })
    .input(type({ serviceId: type('string') }))
    .output(OutboundIpsSchema),
  postCronJobsCronJobIdRuns: oc
    .route({
      method: 'POST',
      path: '/cron-jobs/{cronJobId}/runs',
      tags: ['Services - Cron Jobs'],
      summary: 'Trigger cron job run',
      description: 'Trigger a run for a cron job and cancel any active runs.',
    })
    .input(type({ cronJobId: type('string') }))
    .output(CronJobRunSchema),
  deleteCronJobsCronJobIdRuns: oc
    .route({
      method: 'DELETE',
      path: '/cron-jobs/{cronJobId}/runs',
      tags: ['Services - Cron Jobs'],
      summary: 'Cancel running cron job',
      description: 'Cancel a currently running cron job.',
      successStatus: 204,
      successDescription: 'Canceled',
    })
    .input(type({ cronJobId: type('string') })),
  getEventsEventId: oc
    .route({
      method: 'GET',
      path: '/events/{eventId}',
      tags: ['Events'],
      summary: 'Retrieve event',
      description: 'Retrieve the details of a particular event\n',
    })
    .input(type({ eventId: type('string').and(/^evt-[0-9a-z]{20}$/) }))
    .output(
      type({
        id: Paths1events1EventIdParameters0Schema,
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        serviceId: 'string',
        type: type.enumerated(
          'artifact_fetch_failed',
          'artifact_source_changed',
          'autoscaling_config_changed',
          'autoscaling_ended',
          'autoscaling_started',
          'branch_deleted',
          'build_ended',
          'build_started',
          'commit_ignored',
          'cron_job_run_ended',
          'cron_job_run_started',
          'deploy_ended',
          'deploy_started',
          'disk_created',
          'disk_updated',
          'disk_deleted',
          'disk_snapshot_restored',
          'image_pull_failed',
          'instance_count_changed',
          'job_run_ended',
          'maintenance_mode_enabled',
          'maintenance_mode_uri_updated',
          'maintenance_ended',
          'maintenance_started',
          'pipeline_minutes_exhausted',
          'plan_changed',
          'pre_deploy_ended',
          'pre_deploy_started',
          'server_available',
          'server_failed',
          'server_hardware_failure',
          'server_restarted',
          'service_resumed',
          'service_suspended',
          'zero_downtime_redeploy_ended',
          'zero_downtime_redeploy_started',
          'edge_cache_enabled',
          'edge_cache_disabled',
          'edge_cache_purged',
          'auto_deploy_disabled',
          'auto_deploy_enabled',
          'postgres_available',
          'postgres_backup_completed',
          'postgres_backup_failed',
          'postgres_backup_started',
          'postgres_cluster_leader_changed',
          'postgres_connection_pool_changed',
          'postgres_connection_pool_enabled_changed',
          'postgres_created',
          'postgres_disk_size_changed',
          'postgres_disk_autoscaling_enabled_changed',
          'postgres_ha_status_changed',
          'postgres_restarted',
          'postgres_unavailable',
          'postgres_upgrade_failed',
          'postgres_upgrade_started',
          'postgres_upgrade_succeeded',
          'postgres_restore_failed',
          'postgres_restore_succeeded',
          'postgres_read_replicas_changed',
          'postgres_pitr_checkpoint_started',
          'postgres_pitr_checkpoint_failed',
          'postgres_pitr_checkpoint_completed',
          'postgres_read_replica_stale',
          'postgres_wal_archive_failed',
          'key_value_available',
          'key_value_config_restart',
          'key_value_unhealthy',
        ),
        details: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        type(
                                                                                          type(
                                                                                            type(
                                                                                              type(
                                                                                                type(
                                                                                                  type(
                                                                                                    type(
                                                                                                      type(
                                                                                                        type(
                                                                                                          {
                                                                                                            buildId:
                                                                                                              type(
                                                                                                                'string',
                                                                                                              ).describe(
                                                                                                                'The build published by the build source that could not be fetched.',
                                                                                                              ),
                                                                                                            message:
                                                                                                              'string',
                                                                                                          },
                                                                                                        ),
                                                                                                      ).or(
                                                                                                        type(
                                                                                                          {
                                                                                                            'fromBuildSourceId?':
                                                                                                              type(
                                                                                                                'string',
                                                                                                              ).describe(
                                                                                                                'The previously linked build source. Absent when the service was newly attached.',
                                                                                                              ),
                                                                                                            'toBuildSourceId?':
                                                                                                              type(
                                                                                                                'string',
                                                                                                              ).describe(
                                                                                                                'The newly linked build source. Absent when the service was detached.',
                                                                                                              ),
                                                                                                          },
                                                                                                        ),
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      type(
                                                                                                        {
                                                                                                          'fromConfig?':
                                                                                                            Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                                                                                                          toConfig:
                                                                                                            Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                                                                                                        },
                                                                                                      ),
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    type(
                                                                                                      {
                                                                                                        fromInstances:
                                                                                                          'number.integer',
                                                                                                        toInstances:
                                                                                                          'number.integer',
                                                                                                      },
                                                                                                    ),
                                                                                                  ),
                                                                                                ).or(
                                                                                                  type(
                                                                                                    {
                                                                                                      fromInstances:
                                                                                                        'number.integer',
                                                                                                      toInstances:
                                                                                                        'number.integer',
                                                                                                      'currentCPU?':
                                                                                                        'number.integer',
                                                                                                      'targetCPU?':
                                                                                                        'number.integer',
                                                                                                      'currentMemory?':
                                                                                                        'number.integer',
                                                                                                      'targetMemory?':
                                                                                                        'number.integer',
                                                                                                    },
                                                                                                  ),
                                                                                                ),
                                                                                              ).or(
                                                                                                type(
                                                                                                  {
                                                                                                    deletedBranch:
                                                                                                      'string',
                                                                                                    newBranch:
                                                                                                      'string',
                                                                                                  },
                                                                                                ),
                                                                                              ),
                                                                                            ).or(
                                                                                              type({
                                                                                                buildId:
                                                                                                  'string',
                                                                                                buildStatus:
                                                                                                  "'succeeded' | 'failed' | 'canceled'",
                                                                                                reason:
                                                                                                  type(
                                                                                                    {
                                                                                                      'buildFailed?':
                                                                                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                                                                                                      'newBuild?':
                                                                                                        type(
                                                                                                          {
                                                                                                            id: 'string',
                                                                                                          },
                                                                                                        ),
                                                                                                      'newDeploy?':
                                                                                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                                                                                                      'failure?':
                                                                                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                                                                                                    },
                                                                                                  ),
                                                                                                status:
                                                                                                  'number.integer',
                                                                                              }),
                                                                                            ),
                                                                                          ).or(
                                                                                            type({
                                                                                              buildId:
                                                                                                'string',
                                                                                              trigger:
                                                                                                type(
                                                                                                  {
                                                                                                    firstBuild:
                                                                                                      type(
                                                                                                        'boolean',
                                                                                                      ).describe(
                                                                                                        'Deploy was triggered by service creation',
                                                                                                      ),
                                                                                                    envUpdated:
                                                                                                      type(
                                                                                                        'boolean',
                                                                                                      ).describe(
                                                                                                        'Deploy was triggered by an environment update',
                                                                                                      ),
                                                                                                    manual:
                                                                                                      type(
                                                                                                        'boolean',
                                                                                                      ).describe(
                                                                                                        'Deploy was triggered manually from the dashboard',
                                                                                                      ),
                                                                                                    'user?':
                                                                                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                                                                                    'updatedProperty?':
                                                                                                      type(
                                                                                                        'string',
                                                                                                      ).describe(
                                                                                                        'Updated property that triggered the deploy',
                                                                                                      ),
                                                                                                    'newCommit?':
                                                                                                      type(
                                                                                                        'string',
                                                                                                      ).describe(
                                                                                                        'Commit that triggered the deploy',
                                                                                                      ),
                                                                                                    deployedByRender:
                                                                                                      type(
                                                                                                        'boolean',
                                                                                                      ).describe(
                                                                                                        'Deploy was triggered by Render',
                                                                                                      ),
                                                                                                    clearCache:
                                                                                                      type(
                                                                                                        'boolean',
                                                                                                      ).describe(
                                                                                                        'Whether the cache was cleared for the deploy',
                                                                                                      ),
                                                                                                    rollback:
                                                                                                      type(
                                                                                                        'boolean',
                                                                                                      ).describe(
                                                                                                        'Whether the deploy was triggered by a rollback',
                                                                                                      ),
                                                                                                    'rollbackTargetDeployId?':
                                                                                                      type(
                                                                                                        'string',
                                                                                                      ).describe(
                                                                                                        'Deploy ID that was rolled back to',
                                                                                                      ),
                                                                                                  },
                                                                                                ),
                                                                                            }),
                                                                                          ),
                                                                                        ).or(
                                                                                          type({
                                                                                            id: type(
                                                                                              'string',
                                                                                            ).describe(
                                                                                              'the commit id',
                                                                                            ),
                                                                                            url: type(
                                                                                              'string',
                                                                                            ).describe(
                                                                                              'the commit url',
                                                                                            ),
                                                                                          }),
                                                                                        ),
                                                                                      ).or(
                                                                                        type({
                                                                                          cronJobRunId:
                                                                                            'string',
                                                                                          status:
                                                                                            "'canceled' | 'pending' | 'successful' | 'unsuccessful'",
                                                                                          'reason?':
                                                                                            type({
                                                                                              evicted:
                                                                                                'boolean',
                                                                                              'evictionReason?':
                                                                                                type(
                                                                                                  'string',
                                                                                                ).describe(
                                                                                                  'Details about why the application was evicted.',
                                                                                                ),
                                                                                              'nonZeroExit?':
                                                                                                type(
                                                                                                  'number.integer',
                                                                                                ).describe(
                                                                                                  'If present, the application exited with the specified non-zero status.',
                                                                                                ),
                                                                                              'earlyExit?':
                                                                                                type(
                                                                                                  'boolean',
                                                                                                ).describe(
                                                                                                  'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                                                                                                ),
                                                                                              'oomKilled?':
                                                                                                type(
                                                                                                  {
                                                                                                    memoryLimit:
                                                                                                      'string',
                                                                                                  },
                                                                                                ),
                                                                                              'timedOutSeconds?':
                                                                                                type(
                                                                                                  'bigint | number.integer',
                                                                                                )
                                                                                                  .or(
                                                                                                    /^-?\d+$/,
                                                                                                  )
                                                                                                  .pipe(
                                                                                                    (
                                                                                                      data,
                                                                                                    ) =>
                                                                                                      BigInt(
                                                                                                        data,
                                                                                                      ),
                                                                                                  )
                                                                                                  .narrow(
                                                                                                    (
                                                                                                      data,
                                                                                                      ctx,
                                                                                                    ) =>
                                                                                                      (data >=
                                                                                                        -9223372036854775808n &&
                                                                                                        data <=
                                                                                                          9223372036854775807n) ||
                                                                                                      ctx.mustBe(
                                                                                                        'an int64',
                                                                                                      ),
                                                                                                  ),
                                                                                              'unhealthy?':
                                                                                                'string',
                                                                                              'timedOutReason?':
                                                                                                'string',
                                                                                            }),
                                                                                          'user?':
                                                                                            type({
                                                                                              id: 'string',
                                                                                              email:
                                                                                                'string',
                                                                                            }).describe(
                                                                                              'User who triggered the action',
                                                                                            ),
                                                                                        }),
                                                                                      ),
                                                                                    ).or(
                                                                                      type({
                                                                                        cronJobRunId:
                                                                                          'string',
                                                                                      }),
                                                                                    ),
                                                                                  ).or(
                                                                                    type({
                                                                                      deployId:
                                                                                        'string',
                                                                                      reason:
                                                                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                                                                                      deployStatus:
                                                                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                                                                                      status:
                                                                                        'number.integer',
                                                                                      'buildId?':
                                                                                        type(
                                                                                          'string',
                                                                                        ).describe(
                                                                                          "Set when the deploy shipped a build published by the service's linked build source.",
                                                                                        ),
                                                                                    }),
                                                                                  ),
                                                                                ).or(
                                                                                  type({
                                                                                    deployId:
                                                                                      'string',
                                                                                    trigger:
                                                                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                                                                                    'buildId?':
                                                                                      type(
                                                                                        'string',
                                                                                      ).describe(
                                                                                        "Set when the deploy ships a build published by the service's linked build source.",
                                                                                      ),
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type({
                                                                                  diskId:
                                                                                    Paths1disks1DiskIdParameters0Schema,
                                                                                  sizeGB:
                                                                                    'number.integer',
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type({
                                                                                diskId:
                                                                                  Paths1disks1DiskIdParameters0Schema,
                                                                                fromSizeGB:
                                                                                  'number.integer',
                                                                                toSizeGB:
                                                                                  'number.integer',
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type({
                                                                              diskId:
                                                                                Paths1disks1DiskIdParameters0Schema,
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type({
                                                                            diskId:
                                                                              Paths1disks1DiskIdParameters0Schema,
                                                                            'instanceId?': type(
                                                                              'string',
                                                                            ).describe(
                                                                              'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
                                                                            ),
                                                                            'snapshotCreatedAt?':
                                                                              type(
                                                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                                              ).describe(
                                                                                'When the restored snapshot was taken',
                                                                              ),
                                                                            triggeredByUser:
                                                                              'string | null',
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          diskId:
                                                                            Paths1disks1DiskIdParameters0Schema,
                                                                          diskName: 'string',
                                                                          mountPath: 'string',
                                                                          usagePercent: 'number',
                                                                          thresholdPercent:
                                                                            'number',
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        diskId:
                                                                          Paths1disks1DiskIdParameters0Schema,
                                                                        diskName: 'string',
                                                                        mountPath: 'string',
                                                                        usagePercent: 'number',
                                                                        thresholdPercent: 'number',
                                                                      }),
                                                                    ),
                                                                  ).or(
                                                                    type({
                                                                      message: 'string',
                                                                      imageURL: 'string',
                                                                    }),
                                                                  ),
                                                                ).or(type({ deployId: 'string' })),
                                                              ).or(type({ deployId: 'string' })),
                                                            ).or(
                                                              type({
                                                                fromInstances: 'number.integer',
                                                                toInstances: 'number.integer',
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              jobId:
                                                                Paths1services1ServiceId1jobs1JobIdParameters1Schema,
                                                              status:
                                                                Paths1services1ServiceId1jobsGetParameters2SchemaItems,
                                                              'reason?':
                                                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                                                            }),
                                                          ),
                                                        ).or(type({ enabled: 'boolean' })),
                                                      ).or(
                                                        type({
                                                          fromURI: 'string',
                                                          toURI: 'string',
                                                        }),
                                                      ),
                                                    ).or(type({})),
                                                  ).or(
                                                    type({
                                                      trigger: type({
                                                        'user?':
                                                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                                        manual: type('boolean').describe(
                                                          'Maintenance was triggered manually',
                                                        ),
                                                        startedByRender: type('boolean').describe(
                                                          'Maintenance was triggered by Render',
                                                        ),
                                                      }),
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    buildId: 'string',
                                                    trigger:
                                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                                                  }),
                                                ),
                                              ).or(type({ from: 'string', to: 'string' })),
                                            ).or(
                                              type({
                                                deployCommandExecutionId: 'string',
                                                deployId: 'string',
                                                preDeployStatus:
                                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                                                reason:
                                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                                                status: 'number.integer',
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              deployCommandExecutionId: 'string',
                                              deployId: 'string',
                                            }),
                                          ),
                                        ).or(type({})),
                                      ).or(
                                        type({
                                          'instanceID?': type('string').and(
                                            /^srv-[0-9a-z]{20}-[0-9a-z]{5}$/,
                                          ),
                                          'reason?':
                                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                                        }),
                                      ),
                                    ).or(type({})),
                                  ).or(type({ triggeredByUser: 'string | null' })),
                                ).or(type({})),
                              ).or(type({})),
                            ).or(
                              type({
                                actor: 'string',
                                'suspendedByUser?':
                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                              }),
                            ),
                          ).or(
                            type({
                              actor: 'string',
                              'resumedByUser?':
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                            }),
                          ),
                        ).or(type({})),
                      ).or(type({ trigger: 'string' })),
                    ).or(
                      type({
                        trigger: type({
                          manual: type('boolean').describe(
                            'Edge Cache change was triggered manually from the dashboard',
                          ),
                          'user?':
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          system: type('boolean').describe(
                            'Edge Cache Change was triggered by Render',
                          ),
                        }),
                      }),
                    ),
                  ).or(
                    type({
                      trigger:
                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                    }),
                  ),
                ).or(
                  type({
                    trigger:
                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                  }),
                ),
              ).or(
                type({
                  reason: type('string').describe(
                    'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
                  ),
                  'fromTrigger?': type('unknown').describe(
                    'The auto-deploy trigger value immediately before it was disabled',
                  ),
                }),
              ),
            ).or(
              type({
                'newTrigger?': type('unknown').describe(
                  'The auto-deploy trigger value after it was re-enabled',
                ),
              }),
            ),
          ).or(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(type(type(type({})).or(type({}))).or(type({}))).or(
                                              type({}),
                                            ),
                                          ).or(type({ 'leaderId?': 'string' })),
                                        ).or(
                                          type({
                                            'user?':
                                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                            from: 'string',
                                            to: 'string',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'user?':
                                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                          enabled: 'boolean',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'user?':
                                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'user?':
                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                      fromDiskSize: 'number.integer',
                                      toDiskSize: 'number.integer',
                                    }),
                                  ),
                                ).or(type({ fromStatus: 'string', toStatus: 'string' })),
                              ).or(
                                type({
                                  fromReplicas: 'number.integer',
                                  toReplicas: 'number.integer',
                                }),
                              ),
                            ).or(
                              type({
                                'user?':
                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                              }),
                            ),
                          ).or(type({})),
                        ).or(type({ fromVersion: 'string', toVersion: 'string' })),
                      ).or(
                        type({
                          'user?':
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          fromVersion: 'string',
                          toVersion: 'string',
                        }),
                      ),
                    ).or(type({ fromVersion: 'string', toVersion: 'string' })),
                  ).or(type({})),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ),
        ).or(type(type(type({})).or(type({ reason: 'string', message: 'string' }))).or(type({}))),
      }),
    ),
  getLogs: oc
    .route({
      method: 'GET',
      path: '/logs',
      tags: ['Logs'],
      summary: 'List logs',
      description:
        'List logs matching the provided filters. Logs are paginated by start and end timestamps.\nThere are more logs to fetch if `hasMore` is true in the response. Provide the `nextStartTime`\nand `nextEndTime` timestamps as the `startTime` and `endTime` query parameters to fetch the next page of logs.\n\nYou can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner.\n',
      successDescription: 'A collection of logs with pagination metadata',
    })
    .input(
      type({
        ownerId: type('string'),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': type("'forward' | 'backward'"),
        'resource?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'project?': type('string'),
        'environment?': type('string'),
        'region?': type('string'),
        'instance?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'host?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statusCode?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'method?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'task?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'taskRun?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sandbox?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'build?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'level?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'text?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'path?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(
      type({
        hasMore: type('boolean').describe('True if there are more logs to fetch'),
        nextStartTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start time to use in the next query to fetch the next set of logs'),
        nextEndTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end time to use in the next query to fetch the next set of logs'),
        logs: type(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema).array(),
      }).describe('A run of a cron job'),
    ),
  getLogsSubscribe: oc
    .route({
      method: 'GET',
      path: '/logs/subscribe',
      tags: ['Logs'],
      summary: 'Subscribe to new logs',
      description:
        'Open a websocket connection to subscribe to logs matching the provided filters. Logs are streamed in real-time as they are generated.\n\nYou can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner.\n',
    })
    .input(
      type({
        ownerId: type('string'),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
  getLogsValues: oc
    .route({
      method: 'GET',
      path: '/logs/values',
      tags: ['Logs'],
      summary: 'List log label values',
      description:
        'List all values for a given log label in the logs matching the provided filters.',
      successDescription: 'An array of possible values for a log label',
    })
    .input(
      type({
        ownerId: type('string'),
        label: type("'instance' | 'host' | 'statusCode' | 'method' | 'level' | 'type'"),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type('string[]')),
  getLogsStreamsOwnerOwnerId: oc
    .route({
      method: 'GET',
      path: '/logs/streams/owner/{ownerId}',
      tags: ['Logs'],
      summary: 'Retrieve log stream',
      description: 'Returns log stream information for the specified workspace.',
      successDescription: 'Owner log stream setting',
    })
    .input(type({ ownerId: type('string') }))
    .output(
      type({
        'ownerId?': type('string').describe('The ID of the owner.'),
        'endpoint?': type('string').describe('The endpoint to stream logs to.'),
        'preview?':
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
      }).describe('Owner log stream settings'),
    ),
  putLogsStreamsOwnerOwnerId: oc
    .route({
      method: 'PUT',
      path: '/logs/streams/owner/{ownerId}',
      tags: ['Logs'],
      summary: 'Update log stream',
      description:
        'Updates log stream information for the specified workspace. All logs for resources owned by this workspace will be sent to this log stream unless overridden by individual resources.',
    })
    .input(
      type({
        ownerId: type('string'),
        'endpoint?': type('string').describe('The endpoint to stream logs to.'),
        'token?': type('string').describe('The optional token to authenticate the log stream.'),
        preview: type("'send' | 'drop'").describe('Whether to send logs or drop them.'),
      }),
    ),
  deleteLogsStreamsOwnerOwnerId: oc
    .route({
      method: 'DELETE',
      path: '/logs/streams/owner/{ownerId}',
      tags: ['Logs'],
      summary: 'Delete log stream',
      description: 'Removes the log stream for the specified workspace.',
      successStatus: 204,
      successDescription: 'Log stream setting deleted',
    })
    .input(type({ ownerId: type('string') })),
  getLogsStreamsResource: oc
    .route({
      method: 'GET',
      path: '/logs/streams/resource',
      tags: ['Logs'],
      summary: 'List log stream overrides',
      description:
        "Lists log stream overrides for the provided workspace that match the provided filters. These overrides take precedence over the workspace's default log stream.",
      successDescription: 'Resource log stream override',
    })
    .input(
      type({
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'logStreamId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'resourceId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'setting?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'send' | 'drop'").describe('Whether to send logs or drop them.')).array(),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(
      type(
        Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema,
      ).array(),
    ),
  getLogsStreamsResourceResourceId: oc
    .route({
      method: 'GET',
      path: '/logs/streams/resource/{resourceId}',
      tags: ['Logs'],
      summary: 'Retrieve log stream override',
      description:
        "Returns log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.",
      successDescription: 'Resource log stream override',
    })
    .input(type({ resourceId: type('string') }))
    .output(
      type({
        'resourceId?': type('string').describe('The ID of the resource.'),
        'endpoint?': type('string').describe(
          'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
        ),
        'setting?': Paths1logs1streams1resourceGetParameters3SchemaItems,
      }).describe('Resource log stream overrides'),
    ),
  putLogsStreamsResourceResourceId: oc
    .route({
      method: 'PUT',
      path: '/logs/streams/resource/{resourceId}',
      tags: ['Logs'],
      summary: 'Update log stream override',
      description:
        "Updates log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.",
    })
    .input(
      type({
        resourceId: type('string'),
        'endpoint?':
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
        'token?':
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
        setting: Paths1logs1streams1resourceGetParameters3SchemaItems,
      }),
    ),
  deleteLogsStreamsResourceResourceId: oc
    .route({
      method: 'DELETE',
      path: '/logs/streams/resource/{resourceId}',
      tags: ['Logs'],
      summary: 'Delete log stream override',
      description:
        "Removes the log stream override for the specified resource. After deletion, the resource will use the workspace's default log stream setting.",
      successStatus: 204,
      successDescription: 'Log stream setting deleted',
    })
    .input(type({ resourceId: type('string') })),
  getMetricsStreamOwnerId: oc
    .route({
      method: 'GET',
      path: '/metrics-stream/{ownerId}',
      tags: ['Metrics'],
      summary: 'Retrieve metrics stream',
      description: 'Returns metrics stream information for the specified workspace.',
      successDescription: 'The metrics stream integration for the owner',
    })
    .input(type({ ownerId: type('string') }))
    .output(Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema),
  putMetricsStreamOwnerId: oc
    .route({
      method: 'PUT',
      path: '/metrics-stream/{ownerId}',
      tags: ['Metrics'],
      summary: 'Create or update metrics stream',
      description: 'Creates or updates the metrics stream for the specified workspace.',
      successDescription: 'metrics stream successfully updated',
    })
    .input(
      type({
        ownerId: type('string'),
        'provider?': type(
          "'BETTER_STACK' | 'GRAFANA' | 'DATADOG' | 'NEW_RELIC' | 'HONEYCOMB' | 'SIGNOZ' | 'GROUNDCOVER' | 'LOGFIRE' | 'CUSTOM'",
        ).describe('Provider to send metrics to'),
        'url?': type('string').describe('The endpoint URL to stream metrics to'),
        'token?': type('string').describe('Authentication token for the metrics stream'),
      }),
    )
    .output(
      type({
        ownerId: type('string').describe('The ID of the owner'),
        provider:
          Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
        url: type('string').describe('The endpoint URL to stream metrics to'),
      }),
    ),
  deleteMetricsStreamOwnerId: oc
    .route({
      method: 'DELETE',
      path: '/metrics-stream/{ownerId}',
      tags: ['Metrics'],
      summary: 'Delete metrics stream',
      description: 'Deletes the metrics stream for the specified workspace.',
      successStatus: 204,
      successDescription: 'metrics stream integration deleted successfully',
    })
    .input(type({ ownerId: type('string') })),
  getMetricsCpu: oc
    .route({
      method: 'GET',
      path: '/metrics/cpu',
      tags: ['Metrics'],
      summary: 'Get CPU usage',
      description: 'Get CPU usage for one or more resources.\n',
      successDescription: 'A successful response',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'resolutionSeconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 30'),
        'resource?': type('string'),
        'service?': type('string'),
        'project?': type('string'),
        'environment?': type('string'),
        'instance?': type('string'),
        'aggregationMethod?': type("'AVG' | 'MAX' | 'MIN'"),
        'region?': type('string'),
      }),
    )
    .output(
      type(
        type({
          labels: type(
            type({ field: 'string', value: 'string' }).describe('A time series datapoint label'),
          )
            .array()
            .describe('List of labels describing the time series'),
          values: type(
            type({
              timestamp: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              value: 'number',
            }).describe('A time series datapoint value'),
          )
            .array()
            .describe('The values of the time series'),
          unit: 'string',
        }).describe('A time series data point'),
      )
        .array()
        .describe('A collection of time series'),
    ),
  getMetricsCpuLimit: oc
    .route({
      method: 'GET',
      path: '/metrics/cpu-limit',
      tags: ['Metrics'],
      summary: 'Get CPU limit',
      description: 'Get the CPU limit for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getMetricsCpuTarget: oc
    .route({
      method: 'GET',
      path: '/metrics/cpu-target',
      tags: ['Metrics'],
      summary: 'Get CPU target',
      description: 'Get CPU target for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getMetricsMemory: oc
    .route({
      method: 'GET',
      path: '/metrics/memory',
      tags: ['Metrics'],
      summary: 'Get memory usage',
      description: 'Get memory usage for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getMetricsMemoryLimit: oc
    .route({
      method: 'GET',
      path: '/metrics/memory-limit',
      tags: ['Metrics'],
      summary: 'Get memory limit',
      description: 'Get the memory limit for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getMetricsMemoryTarget: oc
    .route({
      method: 'GET',
      path: '/metrics/memory-target',
      tags: ['Metrics'],
      summary: 'Get memory target',
      description: 'Get memory target for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getMetricsHttpRequests: oc
    .route({
      method: 'GET',
      path: '/metrics/http-requests',
      tags: ['Metrics'],
      summary: 'Get HTTP request count',
      description: 'Get the HTTP request count for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'aggregateBy?': type("'statusCode' | 'host'"),
      }),
    ),
  getMetricsHttpLatency: oc
    .route({
      method: 'GET',
      path: '/metrics/http-latency',
      tags: ['Metrics'],
      summary: 'Get HTTP latency',
      description: 'Get HTTP latency metrics for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'host?': type('string'),
        'path?': type('string'),
        'quantile?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
  getMetricsBandwidth: oc
    .route({
      method: 'GET',
      path: '/metrics/bandwidth',
      tags: ['Metrics'],
      summary: 'Get bandwidth usage',
      description: 'Get bandwidth usage for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'resource?': type('string'),
      }),
    ),
  getMetricsBandwidthSources: oc
    .route({
      method: 'GET',
      path: '/metrics/bandwidth-sources',
      tags: ['Metrics'],
      summary: 'Get bandwidth usage breakdown by traffic source',
      description:
        'Get bandwidth usage for one or more resources broken down by traffic source (HTTP, WebSocket, NAT, PrivateLink).\n\nReturns hourly data points with traffic source breakdown. Traffic source data is available from March 9, 2025 onwards.\nQueries for earlier dates will return a 400 Bad Request error.\n',
      successDescription: 'A successful response with traffic source breakdown',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'labels?': type({
              'resource?': 'string',
              'trafficSource?': "'total' | 'http' | 'websocket' | 'nat' | 'privatelink'",
            }),
            'values?': type(type({ 'timestamp?': 'number.integer', 'value?': 'number' })).array(),
          }),
        ).array(),
      }),
    ),
  getMetricsDiskUsage: oc
    .route({
      method: 'GET',
      path: '/metrics/disk-usage',
      tags: ['Metrics'],
      summary: 'Get disk usage',
      description: 'Get persistent disk usage for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getMetricsDiskCapacity: oc
    .route({
      method: 'GET',
      path: '/metrics/disk-capacity',
      tags: ['Metrics'],
      summary: 'Get disk capacity',
      description: 'Get persistent disk capacity for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getMetricsInstanceCount: oc
    .route({
      method: 'GET',
      path: '/metrics/instance-count',
      tags: ['Metrics'],
      summary: 'Get instance count',
      description: 'Get the instance count for one or more resources.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getMetricsActiveConnections: oc
    .route({
      method: 'GET',
      path: '/metrics/active-connections',
      tags: ['Metrics'],
      summary: 'Get active connection count',
      description:
        'Get the number of active connections for one or more Postgres databases or Redis instances.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'resource?': type('string'),
      }),
    ),
  getMetricsReplicationLag: oc
    .route({
      method: 'GET',
      path: '/metrics/replication-lag',
      tags: ['Metrics'],
      summary: 'Get replica lag',
      description: 'Get seconds of replica lag of a Postgres replica.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'resource?': type('string'),
      }),
    ),
  getMetricsFiltersApplication: oc
    .route({
      method: 'GET',
      path: '/metrics/filters/application',
      tags: ['Metrics'],
      summary: 'List queryable instance values',
      description: 'List instance values to filter by for one or more resources.\n',
      successDescription: 'A successful response',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type(type({ 'filter?': "'instance'", 'values?': 'string[]' }))
        .array()
        .describe('A collection of filter values for application metrics'),
    ),
  getMetricsFiltersHttp: oc
    .route({
      method: 'GET',
      path: '/metrics/filters/http',
      tags: ['Metrics'],
      summary: 'List queryable status codes and host values',
      description: 'List status codes and host values to filter by for one or more resources.\n',
      successDescription: 'A successful response',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'statusCode?': type('string'),
      }),
    )
    .output(
      type(type({ 'filter?': "'host' | 'statusCode'", 'values?': 'string[]' }))
        .array()
        .describe('A collection of filter values for HTTP metrics'),
    ),
  getMetricsFiltersPath: oc
    .route({
      method: 'GET',
      path: '/metrics/filters/path',
      tags: ['Metrics'],
      summary: 'List queryable paths',
      description:
        'The path suggestions are based on the most recent 5000 log lines as filtered by the provided filters',
      successDescription: 'A successful response',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type('string[]').describe('A collection of suggested paths to filter by')),
  getMetricsTaskRunsQueued: oc
    .route({
      method: 'GET',
      path: '/metrics/task-runs-queued',
      tags: ['Metrics'],
      summary: 'Get task runs queued count',
      description: 'Get the total number of task runs queued for one or more tasks.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'resource?': type('string'),
      }),
    ),
  getMetricsTaskRunsCompleted: oc
    .route({
      method: 'GET',
      path: '/metrics/task-runs-completed',
      tags: ['Metrics'],
      summary: 'Get task runs completed count',
      description:
        'Get the total number of task runs completed for one or more tasks. Optionally filter by state (succeeded/failed) or aggregate by state.\n',
    })
    .input(
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': type("'succeeded' | 'failed'"),
        'aggregateBy?': type("'state'"),
      }),
    ),
  getKeyValue: oc
    .route({
      method: 'GET',
      path: '/key-value',
      tags: ['Key Value'],
      summary: 'List Key Value instances',
      description:
        'List Key Value instances matching the provided filters. If no filters are provided, all Key Value instances are returned.\n',
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'region?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'environmentId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(KeyValueWithCursorSchema).array()),
  postKeyValue: oc
    .route({
      method: 'POST',
      path: '/key-value',
      tags: ['Key Value'],
      summary: 'Create Key Value instance',
      description: 'Create a new Key Value instance.\n',
      successStatus: 201,
    })
    .input(KeyValuePOSTInputSchema)
    .output(KeyValueDetailSchema),
  getKeyValueRedisId: oc
    .route({
      method: 'GET',
      path: '/key-value/{redisId}',
      tags: ['Key Value'],
      summary: 'Retrieve Key Value instance',
      description: 'Retrieve a Key Value instance by ID.\n',
      successDescription: 'Successful response',
    })
    .input(type({ redisId: type('string') }))
    .output(KeyValueDetailSchema),
  deleteKeyValueRedisId: oc
    .route({
      method: 'DELETE',
      path: '/key-value/{redisId}',
      tags: ['Key Value'],
      summary: 'Delete Key Value instance',
      description: 'Delete a Key Value instance by ID.\n',
      successStatus: 204,
      successDescription: 'Key Value instance deleted',
    })
    .input(type({ redisId: type('string') })),
  patchKeyValueRedisId: oc
    .route({
      method: 'PATCH',
      path: '/key-value/{redisId}',
      tags: ['Key Value'],
      summary: 'Update Key Value instance',
      description:
        'Update a Key Value instance by ID. Note that changing your plan, max memory policy, or persistence mode will restart your Key Value instance.\n',
      successDescription: 'Updated',
    })
    .input(
      type({
        redisId: type('string'),
        'name?': type('string').describe('The name of the Key Value instance'),
        'plan?': KeyValuePlanSchema,
        'maxmemoryPolicy?': MaxmemoryPolicySchema,
        'persistenceMode?': PersistenceModeSchema,
        'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
      }),
    )
    .output(KeyValueDetailSchema),
  getKeyValueRedisIdConnectionInfo: oc
    .route({
      method: 'GET',
      path: '/key-value/{redisId}/connection-info',
      tags: ['Key Value'],
      summary: 'Retrieve Key Value connection info',
      description:
        'Retrieve connection info for a Key Value instance by ID. Connection info includes sensitive information.\n',
      successDescription: 'Successful response',
    })
    .input(type({ redisId: type('string') }))
    .output(KeyValueConnectionInfoSchema),
  postKeyValueRedisIdSuspend: oc
    .route({
      method: 'POST',
      path: '/key-value/{redisId}/suspend',
      tags: ['Key Value'],
      summary: 'Suspend Key Value instance',
      description: 'Suspend a Key Value instance by ID.\n',
      successStatus: 202,
      successDescription: 'Service suspended successfully',
    })
    .input(type({ redisId: type('string') })),
  postKeyValueRedisIdResume: oc
    .route({
      method: 'POST',
      path: '/key-value/{redisId}/resume',
      tags: ['Key Value'],
      summary: 'Resume Key Value instance',
      description: 'Resume a Key Value instance by ID.\n',
      successStatus: 202,
      successDescription: 'Service resumed successfully',
    })
    .input(type({ redisId: type('string') })),
  getRedis: oc
    .route({
      method: 'GET',
      path: '/redis',
      tags: ['Redis (Deprecated)'],
      summary: 'List Redis instances',
      description:
        'List Redis instances matching the provided filters. If no filters are provided, all Redis instances are returned.\nThis API is deprecated in favor of the Key Value API.\n',
      deprecated: true,
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'region?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'environmentId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(RedisWithCursorSchema).array()),
  postRedis: oc
    .route({
      method: 'POST',
      path: '/redis',
      tags: ['Redis (Deprecated)'],
      summary: 'Create Redis instance',
      description:
        'Create a new Redis instance. This API is deprecated in favor of the Key Value API.\n',
      deprecated: true,
      successStatus: 201,
    })
    .input(RedisPOSTInputSchema)
    .output(RedisDetailSchema),
  getRedisRedisId: oc
    .route({
      method: 'GET',
      path: '/redis/{redisId}',
      tags: ['Redis (Deprecated)'],
      summary: 'Retrieve Redis instance',
      description:
        'Retrieve a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      deprecated: true,
      successDescription: 'Successful response',
    })
    .input(type({ redisId: type('string') }))
    .output(RedisDetailSchema),
  deleteRedisRedisId: oc
    .route({
      method: 'DELETE',
      path: '/redis/{redisId}',
      tags: ['Redis (Deprecated)'],
      summary: 'Delete Redis instance',
      description:
        'Delete a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Redis instance deleted',
    })
    .input(type({ redisId: type('string') })),
  patchRedisRedisId: oc
    .route({
      method: 'PATCH',
      path: '/redis/{redisId}',
      tags: ['Redis (Deprecated)'],
      summary: 'Update Redis instance',
      description:
        'Update a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      deprecated: true,
      successDescription: 'Updated',
    })
    .input(
      type({
        redisId: type('string'),
        'name?': type('string').describe('The name of the Redis instance'),
        'plan?': RedisPlanSchema,
        'maxmemoryPolicy?': MaxmemoryPolicySchema,
        'persistenceMode?': PersistenceModeSchema,
        'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
      }),
    )
    .output(RedisDetailSchema),
  getRedisRedisIdConnectionInfo: oc
    .route({
      method: 'GET',
      path: '/redis/{redisId}/connection-info',
      tags: ['Redis (Deprecated)'],
      summary: 'Retrieve Redis connection info',
      description:
        'Retrieve connection info for a Redis instance by ID. Connection info includes sensitive information.\nThis API is deprecated in favor of the Key Value API.\n',
      deprecated: true,
      successDescription: 'Successful response',
    })
    .input(type({ redisId: type('string') }))
    .output(RedisConnectionInfoSchema),
  postRedisRedisIdSuspend: oc
    .route({
      method: 'POST',
      path: '/redis/{redisId}/suspend',
      tags: ['Redis (Deprecated)'],
      summary: 'Suspend Redis instance',
      description:
        'Suspend a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      deprecated: true,
      successStatus: 202,
      successDescription: 'Service suspended successfully',
    })
    .input(type({ redisId: type('string') })),
  postRedisRedisIdResume: oc
    .route({
      method: 'POST',
      path: '/redis/{redisId}/resume',
      tags: ['Redis (Deprecated)'],
      summary: 'Resume Redis instance',
      description:
        'Resume a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      deprecated: true,
      successStatus: 202,
      successDescription: 'Service resumed successfully',
    })
    .input(type({ redisId: type('string') })),
  getPostgres: oc
    .route({
      method: 'GET',
      path: '/postgres',
      tags: ['Postgres'],
      summary: 'List Postgres instances',
      description:
        'List Postgres instances matching the provided filters. If no filters are provided, all Postgres instances are returned.\n',
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'region?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ),
        'suspended?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'suspended' | 'not_suspended'").array(),
          ),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'environmentId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'includeReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(PostgresWithCursorSchema).array()),
  postPostgres: oc
    .route({
      method: 'POST',
      path: '/postgres',
      tags: ['Postgres'],
      summary: 'Create Postgres instance',
      description: 'Create a new Postgres instance.\n',
      successStatus: 201,
    })
    .input(PostgresPOSTInputSchema)
    .output(PostgresDetailSchema),
  getPostgresPostgresId: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}',
      tags: ['Postgres'],
      summary: 'Retrieve Postgres instance',
      description: 'Retrieve a Postgres instance by ID.\n',
      successDescription: 'Successful response',
    })
    .input(type({ postgresId: type('string') }))
    .output(PostgresDetailSchema),
  deletePostgresPostgresId: oc
    .route({
      method: 'DELETE',
      path: '/postgres/{postgresId}',
      tags: ['Postgres'],
      summary: 'Delete Postgres instance',
      description:
        'Delete a Postgres instance by ID. This operation is irreversible, and\nall data will be lost.\n',
      successStatus: 204,
      successDescription: 'Postgres instance deleted',
    })
    .input(type({ postgresId: type('string') })),
  patchPostgresPostgresId: oc
    .route({
      method: 'PATCH',
      path: '/postgres/{postgresId}',
      tags: ['Postgres'],
      summary: 'Update Postgres instance',
      description: 'Update a Postgres instance by ID.\n',
      successDescription: 'Updated',
    })
    .input(
      type({
        postgresId: type('string'),
        'name?': type('string'),
        'plan?': PostgresPOSTInputPropertiesPlanSchema,
        'diskSizeGB?': type('number.integer').describe(
          'The number of gigabytes of disk space to allocate for the database',
        ),
        'enableDiskAutoscaling?': type('boolean'),
        'connectionPool?': type('string').describe(
          "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
        ),
        'enableHighAvailability?': type('boolean'),
        'datadogAPIKey?': type('string').describe(
          'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
        ),
        'datadogSite?': type('string').describe(
          "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
        ),
        'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
        'readReplicas?': ReadReplicasInputSchema,
      }),
    )
    .output(PostgresDetailSchema),
  getPostgresPostgresIdConnectionInfo: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/connection-info',
      tags: ['Postgres'],
      summary: 'Retrieve Postgres connection info',
      description:
        'Retrieve connection info for a Postgres instance by ID. Connection info includes sensitive information.\n',
      successDescription: 'Successful response',
    })
    .input(type({ postgresId: type('string') }))
    .output(PostgresConnectionInfoSchema),
  getPostgresPostgresIdRecovery: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/recovery',
      tags: ['Postgres'],
      summary: 'Retrieve point-in-time recovery status',
      description:
        'Retrieve information on the availability of Postgres point-in-time recovery for a Postgres instance by ID.\n',
      successDescription: 'Successful response',
    })
    .input(type({ postgresId: type('string') }))
    .output(
      type({
        recoveryStatus: type("'AVAILABLE' | 'BACKUP_NOT_READY' | 'NOT_AVAILABLE'").describe(
          'Availability of point-in-time recovery.',
        ),
        'startsAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  postPostgresPostgresIdRecovery: oc
    .route({
      method: 'POST',
      path: '/postgres/{postgresId}/recovery',
      tags: ['Postgres'],
      summary: 'Trigger point-in-time recovery',
      description:
        'Trigger [point-in-time recovery](https://render.com/docs/postgresql-backups) on the Postgres instance with the provided ID.\n',
      successDescription: 'Recovery initiated',
    })
    .input(
      type({
        postgresId: type('string'),
        'restoreName?': type('string').describe('Name of the new database.'),
        'restoreTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The point in time to restore the database to. See `/recovery-info` for restore availability',
        ),
        'datadogApiKey?': type('string').describe(
          'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
        ),
        'datadogSite?': type('string').describe(
          'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
        ),
        'plan?': type('string').describe(
          'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
        ),
        'environmentId?': type('string').describe(
          'The environment to create the new database in. Defaults to the environment of the original database.',
        ),
      }),
    )
    .output(PostgresDetailSchema),
  postPostgresPostgresIdSuspend: oc
    .route({
      method: 'POST',
      path: '/postgres/{postgresId}/suspend',
      tags: ['Postgres'],
      summary: 'Suspend Postgres instance',
      description: 'Suspend a Postgres instance by ID.\n',
      successStatus: 202,
      successDescription: 'Service suspended successfully',
    })
    .input(type({ postgresId: type('string') })),
  postPostgresPostgresIdResume: oc
    .route({
      method: 'POST',
      path: '/postgres/{postgresId}/resume',
      tags: ['Postgres'],
      summary: 'Resume Postgres instance',
      description: 'Resume a Postgres instance by ID.\n',
      successStatus: 202,
      successDescription: 'Service resumed successfully',
    })
    .input(type({ postgresId: type('string') })),
  postPostgresPostgresIdRestart: oc
    .route({
      method: 'POST',
      path: '/postgres/{postgresId}/restart',
      tags: ['Postgres'],
      summary: 'Restart Postgres instance',
      description: 'Restart a Postgres instance by ID.\n',
      successStatus: 202,
      successDescription: 'Service restarted successfully',
    })
    .input(type({ postgresId: type('string') })),
  postPostgresPostgresIdFailover: oc
    .route({
      method: 'POST',
      path: '/postgres/{postgresId}/failover',
      tags: ['Postgres'],
      summary: 'Failover Postgres instance',
      description:
        'Failover a [highly available Postgres](https://render.com/docs/postgresql-high-availability) instance.\n',
      successStatus: 202,
      successDescription: 'Service failed over successfully',
    })
    .input(type({ postgresId: type('string') })),
  getPostgresPostgresIdExport: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/export',
      tags: ['Postgres'],
      summary: 'List Postgres exports',
      description:
        'List [exports](https://render.com/docs/postgresql-backups#logical-backups) for a Postgres instance by ID. Returns a URL to download the export.\n',
    })
    .input(type({ postgresId: type('string') }))
    .output(
      type(
        type({
          id: 'string',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'url?': type('string').describe('URL to download the Postgres export'),
        }),
      ).array(),
    ),
  postPostgresPostgresIdExport: oc
    .route({
      method: 'POST',
      path: '/postgres/{postgresId}/export',
      tags: ['Postgres'],
      summary: 'Create Postgres export',
      description:
        'Create an [export](https://render.com/docs/postgresql-backups#logical-backups) of a Postgres instance by ID.\n',
      successStatus: 202,
      successDescription: 'Export started successfully',
    })
    .input(type({ postgresId: type('string') })),
  getPostgresPostgresIdCredentials: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/credentials',
      tags: ['Postgres'],
      summary: 'List PostgreSQL Users',
      description: 'List PostgreSQL users for the Render Postgres instance with the provided ID.\n',
    })
    .input(type({ postgresId: type('string') }))
    .output(
      type(
        type({
          'username?': 'string',
          'default?': 'boolean',
          'createdAt?': 'string',
          'openConnections?': 'number.integer',
        }),
      ).array(),
    ),
  postPostgresPostgresIdCredentials: oc
    .route({
      method: 'POST',
      path: '/postgres/{postgresId}/credentials',
      tags: ['Postgres'],
      summary: 'Create PostgreSQL User',
      description:
        'Create a new PostgreSQL user for the Render Postgres instance with the provided ID. This becomes the database\'s new "default" user.\n',
      successStatus: 202,
      successDescription: 'PostgreSQL user created successfully',
    })
    .input(
      type({
        postgresId: type('string'),
        username: type('string').describe('Name of the new user.'),
      }),
    ),
  deletePostgresPostgresIdCredentialsUsername: oc
    .route({
      method: 'DELETE',
      path: '/postgres/{postgresId}/credentials/{username}',
      tags: ['Postgres'],
      summary: 'Delete PostgreSQL User',
      description:
        'Delete a PostgreSQL user from the Render Postgres instance with the provided ID.\n',
      successDescription: 'PostgreSQL user deleted',
    })
    .input(type({ postgresId: type('string'), username: type('string') })),
  getPostgresPostgresIdQueryProcesses: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/query/processes',
      tags: ['Postgres'],
      summary: 'List live queries',
      description:
        'List currently running queries (from `pg_stat_activity`) on a Postgres instance by ID.\n',
    })
    .input(type({ postgresId: type('string') }))
    .output(
      type({
        processes: type(
          type({
            'pid?': 'number.integer',
            'databaseName?': 'string',
            'username?': 'string',
            'applicationName?': 'string',
            'clientAddr?': 'string',
            'backendStart?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'queryStart?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'state?': 'string',
            'waitEvent?': 'string',
            'waitEventType?': 'string',
            'query?': 'string',
            'duration?': type('number').describe('Duration of the query, in seconds.'),
            'isLeader?': type('boolean').describe(
              'Whether this process is running against the primary instance of a highly available database.',
            ),
          }).describe('A single live process from pg_stat_activity.'),
        ).array(),
      }),
    ),
  getPostgresPostgresIdQueryTopQueries: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/query/top-queries',
      tags: ['Postgres'],
      summary: 'List top queries',
      description:
        'List the top 50 queries by total execution time (from `pg_stat_statements`) on a Postgres instance by ID.\n',
    })
    .input(type({ postgresId: type('string') }))
    .output(
      type({
        topQueries: type(
          type({
            'queryId?': 'string',
            'query?': 'string',
            'calls?': 'number.integer',
            'totalTimeMs?': 'number',
            'minTimeMs?': 'number',
            'maxTimeMs?': 'number',
            'meanTimeMs?': 'number',
            'stddevTimeMs?': 'number',
            'rows?': 'number.integer',
            'sharedBlocksHit?': 'number.integer',
            'sharedBlocksRead?': 'number.integer',
            'sharedBlocksDirtied?': 'number.integer',
            'sharedBlocksWritten?': 'number.integer',
            'localBlocksHit?': 'number.integer',
            'localBlocksRead?': 'number.integer',
            'localBlocksDirtied?': 'number.integer',
            'localBlocksWritten?': 'number.integer',
            'tempBlocksRead?': 'number.integer',
            'tempBlocksWritten?': 'number.integer',
          }).describe('A single query from pg_stat_statements.'),
        ).array(),
      }),
    ),
  getPostgresPostgresIdQuerySizes: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/query/sizes',
      tags: ['Postgres'],
      summary: 'List database, table, and index sizes',
      description:
        'List the sizes of databases, tables, and indexes on a Postgres instance by ID.\n',
    })
    .input(type({ postgresId: type('string') }))
    .output(
      type({
        sizes: type(
          type({
            'Database?': 'string',
            'Schema?': 'string',
            'Table?': 'string',
            'Index?': 'string',
            'Bytes?': 'number.integer',
          }).describe('The size of an index, table, or database.'),
        ).array(),
      }),
    ),
  getPostgresPostgresIdQueryTableScans: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/query/table-scans',
      tags: ['Postgres'],
      summary: 'List table scans',
      description:
        'List the number of sequential scans performed against each table on a Postgres instance by ID.\n',
    })
    .input(type({ postgresId: type('string') }))
    .output(
      type({
        tableScans: type(
          type({
            'Database?': 'string',
            'Schema?': 'string',
            'Table?': 'string',
            'Scans?': 'number.integer',
          }).describe('The number of sequential scans performed against a table.'),
        ).array(),
      }),
    ),
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      tags: ['Projects & Environments'],
      summary: 'List projects',
      description:
        'List projects matching the provided filters. If no filters are provided, all projects are returned.\n',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(ProjectWithCursorSchema).array()),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      tags: ['Projects & Environments'],
      summary: 'Create project',
      description: 'Create a new project.\n',
      successStatus: 201,
    })
    .input(ProjectPOSTInputSchema)
    .output(ProjectSchema),
  getProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}',
      tags: ['Projects & Environments'],
      summary: 'Retrieve Project',
      description: 'Retrieve the project with the provided ID.\n',
      successDescription: 'Successful response',
    })
    .input(type({ projectId: type('string') }))
    .output(ProjectSchema),
  deleteProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}',
      tags: ['Projects & Environments'],
      summary: 'Delete project',
      description:
        "Delete the project with the provided ID.\n\nRequires _all_ of the project's environments to be empty (i.e., they must contain no services or other resources). Otherwise, deletion fails with a `409` response.\n\nTo delete a non-empty project, do one of the following:\n- First move or delete all contained services and other resources.\n- Delete the project in the [Render Dashboard](https://dashboard.render.com).\n",
      successStatus: 204,
      successDescription: 'Project deleted',
    })
    .input(type({ projectId: type('string') })),
  patchProjectsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{projectId}',
      tags: ['Projects & Environments'],
      summary: 'Update project',
      description:
        'Update the details of a project.\n\nTo update the details of a particular _environment_ in the project, instead use the [Update environment](https://api-docs.render.com/reference/update-environment) endpoint.\n',
      successDescription: 'Updated',
    })
    .input(type({ projectId: type('string'), 'name?': type('string') }))
    .output(ProjectSchema),
  getEnvironments: oc
    .route({
      method: 'GET',
      path: '/environments',
      tags: ['Projects & Environments'],
      summary: 'List environments',
      description:
        "List a particular project's environments matching the provided filters. If no filters are provided, all environments are returned.\n",
      successDescription: 'Successful response',
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        projectId: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'environmentId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(EnvironmentWithCursorSchema).array()),
  postEnvironments: oc
    .route({
      method: 'POST',
      path: '/environments',
      tags: ['Projects & Environments'],
      summary: 'Create environment',
      description: 'Create a new environment belonging to the project with the provided ID.\n',
      successStatus: 201,
    })
    .input(EnvironmentPOSTInputSchema)
    .output(EnvironmentSchema),
  getEnvironmentsEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/environments/{environmentId}',
      tags: ['Projects & Environments'],
      summary: 'Retrieve environment',
      description: 'Retrieve the environment with the provided ID.',
      successDescription: 'Successful response',
    })
    .input(type({ environmentId: type('string') }))
    .output(EnvironmentSchema),
  deleteEnvironmentsEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/environments/{environmentId}',
      tags: ['Projects & Environments'],
      summary: 'Delete environment',
      description:
        'Delete the environment with the provided ID.\n\nRequires the environment to be empty (i.e., it must contain no services or other resources). Otherwise, deletion fails with a `409` response.\n\nTo delete a non-empty environment, do one of the following:\n- First move or delete all contained services and other resources.\n- Delete the environment in the [Render Dashboard](https://dashboard.render.com).\n',
      successStatus: 204,
      successDescription: 'Environment deleted',
    })
    .input(type({ environmentId: type('string') })),
  patchEnvironmentsEnvironmentId: oc
    .route({
      method: 'PATCH',
      path: '/environments/{environmentId}',
      tags: ['Projects & Environments'],
      summary: 'Update environment',
      description: 'Update the details of the environment with the provided ID.',
      successDescription: 'Updated',
    })
    .input(
      type({
        environmentId: type('string'),
        'name?': type('string'),
        'networkIsolationEnabled?': NetworkIsolationEnabledSchema,
        'protectedStatus?': ProtectedStatusSchema,
        'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
      }),
    )
    .output(EnvironmentSchema),
  postEnvironmentsEnvironmentIdResources: oc
    .route({
      method: 'POST',
      path: '/environments/{environmentId}/resources',
      tags: ['Projects & Environments'],
      summary: 'Add resources to environment',
      description: 'Add resources to the environment with the provided ID.\n',
      successStatus: 201,
    })
    .input(
      type({
        environmentId: type('string'),
        resourceIds: type(
          type('string').describe(
            'The ID of an env group, a service, a Postgres database, or a Redis instance',
          ),
        ).array(),
      }),
    )
    .output(EnvironmentSchema),
  deleteEnvironmentsEnvironmentIdResources: oc
    .route({
      method: 'DELETE',
      path: '/environments/{environmentId}/resources',
      tags: ['Projects & Environments'],
      summary: 'Remove resources from environment',
      description: 'Remove resources from the environment with the provided ID.\n',
      successStatus: 204,
      successDescription: 'Resources removed from environment',
    })
    .input(
      type({
        environmentId: type('string'),
        resourceIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').describe(
              'The ID of an env group, a service, a Postgres database, or a Redis instance',
            ),
          ).array(),
        ),
      }),
    ),
  getEnvGroups: oc
    .route({
      method: 'GET',
      path: '/env-groups',
      tags: ['Environment Groups'],
      summary: 'List environment groups',
      description:
        'List environment groups matching the provided filters. If no filters are provided, all environment groups are returned.\n',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'environmentId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(EnvGroupMetaSchema).array()),
  postEnvGroups: oc
    .route({
      method: 'POST',
      path: '/env-groups',
      tags: ['Environment Groups'],
      summary: 'Create environment group',
      description: 'Create a new environment group.\n',
      successStatus: 201,
    })
    .input(EnvGroupPOSTInputSchema)
    .output(EnvGroupSchema),
  getEnvGroupsEnvGroupId: oc
    .route({
      method: 'GET',
      path: '/env-groups/{envGroupId}',
      tags: ['Environment Groups'],
      summary: 'Retrieve environment group',
      description: 'Retrieve an environment group by ID.\n',
      successDescription: 'Successful response',
    })
    .input(type({ envGroupId: type('string') }))
    .output(EnvGroupSchema),
  deleteEnvGroupsEnvGroupId: oc
    .route({
      method: 'DELETE',
      path: '/env-groups/{envGroupId}',
      tags: ['Environment Groups'],
      summary: 'Delete environment group',
      description:
        'Delete the environment group with the provided ID, including all environment variables and secret files it contains.',
      successStatus: 204,
      successDescription: 'environment group deleted',
    })
    .input(type({ envGroupId: type('string') })),
  patchEnvGroupsEnvGroupId: oc
    .route({
      method: 'PATCH',
      path: '/env-groups/{envGroupId}',
      tags: ['Environment Groups'],
      summary: 'Update environment group',
      description: 'Update the attributes of an environment group.',
      successDescription: 'Updated',
    })
    .input(type({ envGroupId: type('string'), name: type('string') }))
    .output(EnvGroupSchema),
  postEnvGroupsEnvGroupIdServicesServiceId: oc
    .route({
      method: 'POST',
      path: '/env-groups/{envGroupId}/services/{serviceId}',
      tags: ['Environment Groups'],
      summary: 'Link service',
      description:
        'Link a particular service to a particular environment group.\n\nThe linked service will have access to the environment variables and secret files in the group.\n',
    })
    .input(type({ envGroupId: type('string'), serviceId: type('string') }))
    .output(EnvGroupSchema),
  deleteEnvGroupsEnvGroupIdServicesServiceId: oc
    .route({
      method: 'DELETE',
      path: '/env-groups/{envGroupId}/services/{serviceId}',
      tags: ['Environment Groups'],
      summary: 'Unlink service',
      description:
        'Unlink a particular service from a particular environment group.\n\nThe service will lose access to the environment variables and secret files in the group.\n',
      successStatus: 204,
      successDescription: 'service unlinked from environment group',
    })
    .input(type({ envGroupId: type('string'), serviceId: type('string') })),
  getEnvGroupsEnvGroupIdEnvVarsEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/env-groups/{envGroupId}/env-vars/{envVarKey}',
      tags: ['Environment Groups'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable in a particular environment group.\n',
    })
    .input(type({ envGroupId: type('string'), envVarKey: type('string') }))
    .output(EnvVarSchema),
  putEnvGroupsEnvGroupIdEnvVarsEnvVarKey: oc
    .route({
      method: 'PUT',
      path: '/env-groups/{envGroupId}/env-vars/{envVarKey}',
      tags: ['Environment Groups'],
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable in a particular environment group.\n',
    })
    .input(type({ envGroupId: type('string'), envVarKey: type('string') }))
    .output(EnvGroupSchema),
  deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKey: oc
    .route({
      method: 'DELETE',
      path: '/env-groups/{envGroupId}/env-vars/{envVarKey}',
      tags: ['Environment Groups'],
      summary: 'Remove environment variable',
      description:
        'Remove a particular environment variable from a particular environment group.\n',
      successStatus: 204,
      successDescription: 'environment variable removed from environment group',
    })
    .input(type({ envGroupId: type('string'), envVarKey: type('string') })),
  getEnvGroupsEnvGroupIdSecretFilesEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/env-groups/{envGroupId}/secret-files/{envVarKey}',
      tags: ['Environment Groups'],
      summary: 'Retrieve secret file',
      description: 'Retrieve a particular secret file in a particular environment group.\n',
    })
    .input(type({ envGroupId: type('string'), envVarKey: type('string') }))
    .output(SecretFileSchema),
  putEnvGroupsEnvGroupIdSecretFilesEnvVarKey: oc
    .route({
      method: 'PUT',
      path: '/env-groups/{envGroupId}/secret-files/{envVarKey}',
      tags: ['Environment Groups'],
      summary: 'Add or update secret file',
      description: 'Add or update a particular secret file in an particular environment group.\n',
    })
    .input(
      type({ envGroupId: type('string'), envVarKey: type('string'), 'content?': type('string') }),
    )
    .output(EnvGroupSchema),
  deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKey: oc
    .route({
      method: 'DELETE',
      path: '/env-groups/{envGroupId}/secret-files/{envVarKey}',
      tags: ['Environment Groups'],
      summary: 'Remove secret file',
      description: 'Remove a particular secret file from a particular environment group.\n',
      successStatus: 204,
      successDescription: 'secret file removed from environment group',
    })
    .input(type({ envGroupId: type('string'), envVarKey: type('string') })),
  getMaintenance: oc
    .route({
      method: 'GET',
      path: '/maintenance',
      tags: ['Maintenance'],
      summary: 'List maintenance runs',
      description: 'List scheduled and/or recent maintenance runs for specified resources.\n',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'resourceId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').describe(
                'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
              ),
            ).array(),
          ),
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'state?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'scheduled' | 'in_progress' | 'user_fix_required' | 'cancelled' | 'succeeded' | 'failed'",
          ).array(),
        ),
      }),
    )
    .output(
      type(Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema).array(),
    ),
  getMaintenanceMaintenanceRunID: oc
    .route({
      method: 'GET',
      path: '/maintenance/{maintenanceRunID}',
      tags: ['Maintenance'],
      summary: 'Retrieve maintenance run',
      description: 'Retrieve the maintenance run with the provided ID.',
      successDescription: 'Successful response',
    })
    .input(type({ maintenanceRunID: type('string').and(/^mrn-[0-9a-z]{20}$/) }))
    .output(
      type({
        id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
        type: 'string',
        scheduledAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'pendingMaintenanceBy?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If present, the maintenance run cannot be scheduled for later than this date-time.',
        ),
        state: Paths1maintenanceGetParameters2SchemaItems,
        resourceId: Paths1maintenanceGetParameters0SchemaItems,
      }),
    ),
  patchMaintenanceMaintenanceRunID: oc
    .route({
      method: 'PATCH',
      path: '/maintenance/{maintenanceRunID}',
      tags: ['Maintenance'],
      summary: 'Update maintenance run',
      description:
        "Update the maintenance run with the provided ID.\n\nUpdates from this endpoint are asynchronous. To check your update's status, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n",
      successStatus: 202,
      successDescription: 'Maintenance run updated',
    })
    .input(
      type({
        'scheduledAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
        ),
      }),
    ),
  postMaintenanceMaintenanceRunIDTrigger: oc.route({
    method: 'POST',
    path: '/maintenance/{maintenanceRunID}/trigger',
    tags: ['Maintenance'],
    summary: 'Trigger maintenance run',
    description:
      "Trigger the scheduled maintenance run with the provided ID.\n\nTriggering maintenance is asynchronous. To check whether maintenance has started, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n\nAs maintenance progresses, the run's `state` will change from `scheduled` to other values, such as `in_progress` and `succeeded`.\n",
    successStatus: 202,
    successDescription: 'Maintenance run triggered',
  }),
  getBuildSources: oc
    .route({
      method: 'GET',
      path: '/build-sources',
      tags: ['Build Sources'],
      summary: 'List build sources',
      description:
        'List build sources matching the provided filters. If `ownerId` is\nomitted, returns build sources across every workspace you can view.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'projectId?': type('string'),
        'includePreviews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(
      type(
        type({
          buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
          cursor: 'string',
        }),
      ).array(),
    ),
  postBuildSources: oc
    .route({
      method: 'POST',
      path: '/build-sources',
      tags: ['Build Sources'],
      summary: 'Create a build source',
      description:
        'Create a build source that can be linked to one or more\nservices in the same workspace.\n\nExactly one of `git` or `image` must be set:\n- `git`: the build source is git-backed. The code is built in\n   the requested `region` (defaults to `oregon`).\n- `image`: the build source is image-backed. It points at an\n  existing image in an external registry; no build is performed.\n\n`envVars`, `secretFiles`, and `envGroupIds` set the build-time\nenvironment and are only valid for `git` sources; the request fails\nif any are provided with `image`.\n',
      successStatus: 201,
    })
    .input(
      type({
        ownerId: 'string',
        name: 'string',
        'projectId?': 'string',
        'git?': type({
          'branch?': 'string',
          'buildCommand?': 'string',
          'buildFilter?':
            Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
          'dockerContext?': type('string').describe(
            'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
          ),
          'dockerfilePath?': 'string',
          runtime: type(
            "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
          ).describe(
            'Build runtime for the build source. Static sites are not supported for build sources.\n',
          ),
          'registryCredentialId?': 'string',
          'region?': type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
            'Defaults to "oregon"',
          ),
          'repoUrl?': 'string',
          'rootDir?': 'string',
        }),
        'image?': type({
          ownerId: 'string',
          'registryCredentialId?': 'string',
          imageUrl: 'string',
        }),
        'serviceIds?': 'string[]',
        'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
        'secretFiles?': type(
          Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        )
          .array()
          .describe("Secret files for the build source's build. Only valid for `git` sources.\n"),
        'envGroupIds?': type('string[]').describe(
          'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
        ),
      }),
    )
    .output(
      type({
        id: Paths1buildSources1BuildSourceIdParameters0Schema,
        name: 'string',
        ownerId: type('string').describe('ID of the workspace this build source belongs to.'),
        'projectId?': type('string').describe(
          'ID of the project this build source is scoped to, if any.',
        ),
        'git?':
          Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit.describe(
            'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
          ),
        'image?':
          Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage.describe(
            'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
          ),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        serviceLinks: type(type({ id: 'string', name: 'string' }))
          .array()
          .describe('Services currently linked to this build source.'),
      }),
    ),
  getBuildSourcesBuildSourceId: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}',
      tags: ['Build Sources'],
      summary: 'Retrieve a build source',
      description: 'Retrieve a shared build source by ID\n',
      successDescription: 'Success',
    })
    .input(type({ buildSourceId: type('string') }))
    .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema),
  deleteBuildSourcesBuildSourceId: oc
    .route({
      method: 'DELETE',
      path: '/build-sources/{buildSourceId}',
      tags: ['Build Sources'],
      summary: 'Delete a build source',
      description: 'Delete the build source with the provided ID.\n',
      successStatus: 204,
      successDescription: 'Build source deleted',
    })
    .input(type({ buildSourceId: type('string') })),
  patchBuildSourcesBuildSourceId: oc
    .route({
      method: 'PATCH',
      path: '/build-sources/{buildSourceId}',
      tags: ['Build Sources'],
      summary: 'Update a build source',
      description:
        "Update a shared build source. Each top-level field is a true patch,\nunset fields are left unchanged.\n\nSupplying `git` or `image` can change the build source's\nunderlying identity:\n- `image` on a git-backed build source switches it to image-backed\n- `git` on an image-backed build source switches it to git-backed\n- `git` on a build source that's already git-backed is a pure\n  patch onto the existing config\n",
      successDescription: 'Success',
    })
    .input(
      type({
        buildSourceId: type('string'),
        'name?': type('string'),
        'git?': type({
          'branch?': 'string',
          'buildCommand?': 'string',
          'buildFilter?': type({ paths: 'string[]', ignoredPaths: 'string[]' }).describe(
            'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
          ),
          'dockerContext?': type('string').describe(
            'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
          ),
          'dockerfilePath?': 'string',
          'runtime?': type(
            "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
          ).describe(
            'Build runtime for the build source. Static sites are not supported for build sources.\n',
          ),
          'registryCredentialId?': type('string').describe(
            'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
          ),
          'region?': type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
            'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
          ),
          'repoUrl?': 'string',
          'rootDir?': 'string',
        }),
        'image?': type({
          'imageUrl?': 'string',
          'registryCredentialId?': type('string').describe(
            'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
          ),
        }).describe(
          "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
        ),
      }),
    )
    .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema),
  getBuildSourcesBuildSourceIdBuilds: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}/builds',
      tags: ['Build Sources'],
      summary: 'List builds in a build source',
      description:
        "List builds in a build source, newest first. Pass the last item's\n`cursor` as the `cursor` parameter to fetch the next page.\n",
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(
      type(
        type({
          build:
            Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
          cursor: 'string',
        }),
      ).array(),
    ),
  postBuildSourcesBuildSourceIdBuilds: oc
    .route({
      method: 'POST',
      path: '/build-sources/{buildSourceId}/builds',
      tags: ['Build Sources'],
      summary: 'Trigger a build',
      description:
        'Start a new build of the build source at the current HEAD of its\nbranch, even if an up-to-date build already exists.\n\nBy default, all services linked to the build source with autodeploy enabled\nwill be deployed. Use `deploy.serviceScope` to override this and choose specific\nlinked services.\n\nUpdating a build source or its build-time environment (env vars,\nsecret files, env groups) with the REST API does not build it. Call\nthis endpoint after those changes to build them.\n\nOnly `git` build sources can be built.\n',
      successStatus: 201,
      successDescription: 'Build started',
    })
    .input(
      type({
        'clearCache?': type("'clear' | 'do_not_clear'").describe(
          "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
        ),
        'deploy?': type({
          serviceScope: type("'autodeploy_only' | 'none' | 'custom'").describe(
            'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
          ),
          'serviceIds?': type('string[]').describe(
            'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
          ),
        }),
      }),
    )
    .output(
      type(
        Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
      ).and(
        type({
          deploys: type(type({ serviceId: 'string', deployId: 'string' }))
            .array()
            .describe('The deploys that the build started, one for each service.'),
          skippedServices: type(
            type({
              serviceId: 'string',
              reason: type("'suspended' | 'deploys_shut_off'").describe(
                "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
              ),
            }),
          )
            .array()
            .describe(
              'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
            ),
        }),
      ),
    ),
  getBuildSourcesBuildSourceIdBuildsBuildId: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}/builds/{buildId}',
      tags: ['Build Sources'],
      summary: 'Retrieve a build',
      description: 'Retrieve a build of a build source, including its status.\n',
    })
    .input(type({ buildId: type('string') }))
    .output(
      type({
        id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
        buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
        'buildRun?': type({
          id: 'string',
          'status?': "'created' | 'inProgress' | 'succeeded' | 'failed' | 'canceled' | 'unknown'",
          'buildStartedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'buildFinishedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'runtime?': "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
          'commitId?': 'string',
          'commitUrl?': 'string',
        }).describe(
          'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
        ),
        'image?': type({
          'imageVersionId?': 'string',
          'SHA?': 'string',
          'ref?': 'string',
          'imageUrl?': 'string',
          'registryCredentialId?': 'string',
        }).describe(
          'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
        ),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'assetsDeletedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getBuildSourcesBuildSourceIdEnvVars: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}/env-vars',
      tags: ['Build Sources'],
      summary: 'List environment variables',
      description: 'List all environment variables for the build source with the provided ID.\n',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(EnvVarWithCursorSchema).array()),
  putBuildSourcesBuildSourceIdEnvVars: oc
    .route({
      method: 'PUT',
      path: '/build-sources/{buildSourceId}/env-vars',
      tags: ['Build Sources'],
      summary: 'Update environment variables',
      description:
        'Replace all environment variables for a build source with the provided list of environment variables.',
    })
    .input(Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema)
    .output(type(EnvVarWithCursorSchema).array()),
  getBuildSourcesBuildSourceIdEnvVarsEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}/env-vars/{envVarKey}',
      tags: ['Build Sources'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable for a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
    })
    .input(type({ envVarKey: type('string') }))
    .output(EnvVarSchema),
  putBuildSourcesBuildSourceIdEnvVarsEnvVarKey: oc
    .route({
      method: 'PUT',
      path: '/build-sources/{buildSourceId}/env-vars/{envVarKey}',
      tags: ['Build Sources'],
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable for a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
    })
    .input(type({ envVarKey: type('string') }))
    .output(EnvVarSchema),
  deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey: oc
    .route({
      method: 'DELETE',
      path: '/build-sources/{buildSourceId}/env-vars/{envVarKey}',
      tags: ['Build Sources'],
      summary: 'Delete environment variable',
      description:
        'Delete a particular environment variable from a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
      successStatus: 204,
      successDescription: 'Environment variable deleted',
    })
    .input(type({ envVarKey: type('string') })),
  getBuildSourcesBuildSourceIdSecretFiles: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}/secret-files',
      tags: ['Build Sources'],
      summary: 'List secret files',
      description: 'List all secret files for the build source with the provided ID.\n',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(SecretFileWithCursorSchema).array()),
  putBuildSourcesBuildSourceIdSecretFiles: oc
    .route({
      method: 'PUT',
      path: '/build-sources/{buildSourceId}/secret-files',
      tags: ['Build Sources'],
      summary: 'Update secret files',
      description:
        "Replace all secret files for a build source with the provided list of secret files.\n\n**Any of the build source's existing secret files not included in this request will be deleted.**\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n",
    })
    .input(
      type(
        Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ).array(),
    )
    .output(type(SecretFileWithCursorSchema).array()),
  getBuildSourcesBuildSourceIdSecretFilesEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
      tags: ['Build Sources'],
      summary: 'Retrieve secret file',
      description:
        'Retrieve a particular secret file for a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
    })
    .input(type({ envVarKey: type('string') }))
    .output(SecretFileSchema),
  putBuildSourcesBuildSourceIdSecretFilesEnvVarKey: oc
    .route({
      method: 'PUT',
      path: '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
      tags: ['Build Sources'],
      summary: 'Add or update secret file',
      description:
        'Add or update a particular secret file for a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
      successStatus: 201,
    })
    .input(type({ envVarKey: type('string'), 'content?': type('string') }))
    .output(SecretFileSchema),
  deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey: oc
    .route({
      method: 'DELETE',
      path: '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
      tags: ['Build Sources'],
      summary: 'Delete secret file',
      description:
        'Delete a particular secret file from a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
      successStatus: 204,
      successDescription: 'Secret file deleted',
    })
    .input(type({ envVarKey: type('string') })),
  postBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: oc
    .route({
      method: 'POST',
      path: '/build-sources/{buildSourceId}/env-groups/{envGroupId}',
      tags: ['Build Sources'],
      summary: 'Link environment group',
      description:
        'Link a particular environment group to a particular build source.\n\nThe build source will have access to the environment variables and secret files in the group at build time.\n',
    })
    .input(type({ envGroupId: type('string') }))
    .output(EnvGroupSchema),
  deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: oc
    .route({
      method: 'DELETE',
      path: '/build-sources/{buildSourceId}/env-groups/{envGroupId}',
      tags: ['Build Sources'],
      summary: 'Unlink environment group',
      description:
        'Unlink a particular environment group from a particular build source.\n\nThe build source will lose access to the environment variables and secret files in the group.\n',
      successStatus: 204,
      successDescription: 'environment group unlinked from build source',
    })
    .input(type({ envGroupId: type('string') })),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description: 'List webhooks',
      successDescription: 'Success',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(WebhookWithCursorSchema).array()),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description: 'Create a new webhook.\n',
      successStatus: 201,
    })
    .input(
      type({
        ownerId: type('string').describe(
          'The ID of the owner (team or personal user) whose resources should be returned',
        ),
        url: 'string',
        name: 'string',
        enabled: 'boolean',
        eventFilter: type(
          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
        )
          .array()
          .describe(
            'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          ),
      }),
    )
    .output(
      type({
        id: Paths1webhooks1WebhookIdParameters0Schema,
        url: 'string',
        name: 'string',
        secret: 'string',
        enabled: 'boolean',
        eventFilter:
          Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
      }),
    ),
  getWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Retrieve a webhook',
      description: 'Retrieve the webhook with the provided ID',
      successDescription: 'Success',
    })
    .input(type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) }))
    .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema),
  deleteWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description: 'Delete the webhook with the provided ID.\n',
      successStatus: 204,
      successDescription: 'Webhook deleted',
    })
    .input(type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) })),
  patchWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description: 'Update the webhook with the provided ID.\n',
      successDescription: 'Updated',
    })
    .input(
      type({
        webhookId: type('string').and(/^whk-[0-9a-z]{20}$/),
        'name?': type('string'),
        'url?': type('string'),
        'enabled?': type('boolean'),
        'eventFilter?':
          Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
      }),
    )
    .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema),
  getWebhooksWebhookIdEvents: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhookId}/events',
      tags: ['Webhooks'],
      summary: 'List webhook events',
      description:
        'Retrieve a list of events that have been sent to this webhook, with optional filtering by timestamp.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'sentBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sentAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'cursor?': type('string'),
      }),
    )
    .output(type(WebhookEventWithCursorSchema).array()),
  getWorkflows: oc
    .route({
      method: 'GET',
      path: '/workflows',
      tags: ['Workflows'],
      summary: 'List workflows',
      description:
        'List workflows that match the provided filters. If no filters are provided, all workflows accessible by the authenticated user are returned.',
      successDescription: 'List of workflows',
    })
    .input(
      type({
        'name?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'workflowID?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'environmentId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(WorkflowWithCursorSchema).array()),
  postWorkflows: oc
    .route({
      method: 'POST',
      path: '/workflows',
      tags: ['Workflows'],
      summary: 'Create a workflow',
      description: 'Create a new workflow service with the specified configuration.',
      successStatus: 201,
      successDescription: 'Workflow created',
    })
    .input(
      type({
        name: 'string',
        ownerId: 'string',
        buildConfig: type({
          'branch?': type('string').describe('The branch to use for the build, if applicable.'),
          buildCommand: type('string').describe(
            'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          ),
          repo: type('string')
            .and(/\S/)
            .describe('The repository URL to use for the build. Cannot be blank.'),
          'rootDir?': type('string').describe(
            'The root directory of the repository to use for the build, if applicable.',
          ),
          runtime:
            Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
        }),
        runCommand: type('string')
          .and(/\S/)
          .describe('The command to run the workflow. Cannot be blank.'),
        region: type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
          'Defaults to "oregon"',
        ),
        'autoDeployTrigger?': type("'commit' | 'off' | 'checksPass'").describe(
          'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
        ),
        'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(
      type({
        id: 'string',
        name: 'string',
        ownerId: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        buildConfig:
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
        runCommand: type('string').describe('Command to run the workflow.'),
        region: Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
        'environmentId?': 'string',
        'slug?': 'string',
        'autoDeployTrigger?':
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
        'defaultVersionId?': type('string').describe(
          'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
        ),
      }),
    ),
  getWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/workflows/{workflowId}',
      tags: ['Workflows'],
      summary: 'Retrieve workflow',
      description: 'Retrieve the workflow service with the provided ID.',
      successDescription: 'Workflow details',
    })
    .input(type({ workflowId: type('string') }))
    .output(Paths1workflowsPostResponses201ContentApplication1jsonSchema),
  deleteWorkflowsWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{workflowId}',
      tags: ['Workflows'],
      summary: 'Delete workflow',
      description: 'Delete the workflow service with the provided ID.',
      successStatus: 204,
      successDescription: 'Workflow deleted',
    })
    .input(type({ workflowId: type('string') })),
  patchWorkflowsWorkflowId: oc
    .route({
      method: 'PATCH',
      path: '/workflows/{workflowId}',
      tags: ['Workflows'],
      summary: 'Update workflow',
      description: 'Update the workflow service with the provided ID.',
      successDescription: 'Workflow updated',
    })
    .input(
      type({
        workflowId: type('string'),
        'name?': type('string'),
        'buildConfig?': type({
          'branch?': type('string').describe('The branch to use for the build, if applicable.'),
          'buildCommand?': type('string').describe(
            'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          ),
          'repo?': type('string')
            .and(/\S/)
            .describe('The repository URL to use for the build. Cannot be blank.'),
          'rootDir?': type('string').describe(
            'The root directory of the repository to use for the build, if applicable.',
          ),
          'runtime?': type("'elixir' | 'go' | 'node' | 'python' | 'ruby'").describe(
            'The runtime environment for the workflow (e.g., node, python, etc.).',
          ),
        }).describe(
          "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
        ),
        'runCommand?': type('string')
          .and(/\S/)
          .describe('The command to run the workflow. Cannot be blank.'),
        'autoDeployTrigger?':
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
      }),
    )
    .output(Paths1workflowsPostResponses201ContentApplication1jsonSchema),
  getWorkflowversions: oc
    .route({
      method: 'GET',
      path: '/workflowversions',
      tags: ['Workflows'],
      summary: 'List workflow versions',
      description: 'List known versions of the workflow service with the provided ID.',
      successDescription: 'List of workflow versions',
    })
    .input(
      type({
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'workflowID?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'workflowVersionId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(WorkflowVersionWithCursorSchema).array()),
  postWorkflowversions: oc
    .route({
      method: 'POST',
      path: '/workflowversions',
      tags: ['Workflows'],
      summary: 'Deploy a workflow version',
      description: 'Creates and deploys a new version of a workflow.',
      successStatus: 202,
      successDescription: 'Workflow version created',
    })
    .input(type({ workflowId: 'string', 'commit?': 'string' })),
  getWorkflowversionsWorkflowVersionId: oc
    .route({
      method: 'GET',
      path: '/workflowversions/{workflowVersionId}',
      tags: ['Workflows'],
      summary: 'Retrieve workflow version',
      description: 'Retrieve the specific workflow service version with the provided ID.',
      successDescription: 'Workflow version details',
    })
    .input(type({ workflowVersionId: type('string') }))
    .output(
      type({
        id: 'string',
        workflowId: 'string',
        name: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        status:
          "'created' | 'building' | 'registering' | 'build_failed' | 'registration_failed' | 'ready'",
      }),
    ),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['Workflow Tasks'],
      summary: 'List tasks',
      description:
        'List workflow tasks that match the provided filters. If no filters are provided, all task definitions accessible by the authenticated user are returned.',
      successDescription: 'List of tasks',
    })
    .input(
      type({
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'taskSlug?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowVersionId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(TaskWithCursorSchema).array()),
  getTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}',
      tags: ['Workflow Tasks'],
      summary: 'Retrieve task',
      description: 'Retrieve the workflow task with the provided ID.',
      successDescription: 'Task details',
    })
    .input(type({ taskId: type('string') }))
    .output(
      type({
        id: 'string',
        name: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'workflowId?': 'string',
        'workflowVersionId?': 'string',
      }),
    ),
  getTaskRuns: oc
    .route({
      method: 'GET',
      path: '/task-runs',
      tags: ['Workflow Tasks'],
      summary: 'List task runs',
      description:
        'List task runs that match the provided filters. If no filters are provided, all task runs accessible by the authenticated user are returned.',
      successDescription: 'List of task runs',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'rootTaskRunId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TaskRunWithCursorSchema).array()),
  postTaskRuns: oc
    .route({
      method: 'POST',
      path: '/task-runs',
      tags: ['Workflow Tasks'],
      summary: 'Run task',
      description:
        'Kicks off a run of the workflow task with the provided ID, passing the provided input data.',
      successStatus: 202,
      successDescription: 'Task run created',
    })
    .input(
      type({
        task: type('string')
          .and(/\S/)
          .describe(
            'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          ),
        input: type(type('unknown[]').describe('Positional arguments passed to the task function'))
          .or(
            type({ '[string]': 'unknown' }).describe(
              'Named parameters passed to the task function as keyword arguments',
            ),
          )
          .describe(
            'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
          ),
        'idempotencyKey?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
          ),
      }),
    )
    .output(
      type({
        id: 'string',
        taskId: 'string',
        status:
          Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        'startedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        parentTaskRunId: 'string',
        'parentTaskAttempt?': type('number.integer').describe(
          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
        ),
        rootTaskRunId: 'string',
        retries: 'number.integer',
        attempts: type(
          type({
            'taskRunId?': type('string').describe(
              'The ID of the task run this attempt belongs to.',
            ),
            attempt: type('number.integer').describe('The 0-indexed attempt number.'),
            status:
              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
            'enqueuedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            startedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'completedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          }),
        ).array(),
      }),
    ),
  getTaskRunsEvents: oc
    .route({
      method: 'GET',
      path: '/task-runs/events',
      tags: ['Workflow Tasks'],
      summary: 'Stream realtime events (SSE)',
      description:
        'Establishes a unidirectional event stream. The server sends events as lines\nformatted per the SSE spec. Clients should set `Accept: text/event-stream`\nand keep the connection open.\n\nThe server sends a `task.completed` event whenever a requested task run reaches\nany terminal state (`completed`, `failed`, or `canceled`).\nThe `status` field of the payload indicates which state was reached.\n\nThe server automatically closes the stream in the following cases:\n\n- All requested task runs have reached a terminal state.\n- The stream has not sent any events for 30 minutes.\n\nFor tasks with a timeout higher than 30 minutes, waiting clients should fall back\nto polling with the [Retrieve task run](https://api-docs.render.com/reference/gettaskrun)\nendpoint.\n',
      successDescription: 'Event stream established',
    })
    .input(
      type({
        taskRunIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
  getTaskRunsTaskRunId: oc
    .route({
      method: 'GET',
      path: '/task-runs/{taskRunId}',
      tags: ['Workflow Tasks'],
      summary: 'Retrieve task run',
      description: 'Retrieve the workflow task run with the provided ID.',
      successDescription: 'Task run details',
    })
    .input(type({ taskRunId: type('string') }))
    .output(
      type({
        id: 'string',
        taskId: 'string',
        status:
          "'pending' | 'running' | 'completed' | 'succeeded' | 'failed' | 'canceled' | 'paused' | 'suspended' | 'sleeping'",
        results: 'unknown[]',
        'error?': type('string').describe('Error message if the task run failed.'),
        'startedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        input: Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
        parentTaskRunId: 'string',
        'parentTaskAttempt?': type('number.integer').describe(
          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
        ),
        rootTaskRunId: 'string',
        retries: 'number.integer',
        attempts: type(
          type({
            'taskRunId?': type('string').describe(
              'The ID of the task run this attempt belongs to.',
            ),
            attempt: type('number.integer').describe('The 0-indexed attempt number.'),
            status:
              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
            'enqueuedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            startedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'completedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'error?': type('string').describe('Error message if the task attempt failed.'),
            'results?':
              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
          }),
        ).array(),
      }),
    ),
  deleteTaskRunsTaskRunId: oc
    .route({
      method: 'DELETE',
      path: '/task-runs/{taskRunId}',
      tags: ['Workflow Tasks'],
      summary: 'Cancel task run',
      description: 'Cancel a running task run with the provided ID.',
      successStatus: 204,
      successDescription: 'Task run canceled',
    })
    .input(type({ taskRunId: type('string') })),
  getFlows: oc
    .route({
      method: 'GET',
      path: '/flows',
      tags: ['Workflow Flows'],
      summary: 'List flows',
      description:
        'List workflow flows that match the provided filters. If no filters are provided, all flow definitions accessible by the authenticated user are returned.',
      successDescription: 'List of flows',
    })
    .input(
      type({
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'flowSlug?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(FlowWithCursorSchema).array()),
  getFlowsFlowId: oc
    .route({
      method: 'GET',
      path: '/flows/{flowId}',
      tags: ['Workflow Flows'],
      summary: 'Retrieve flow',
      description: 'Retrieve the workflow flow with the provided ID.',
      successDescription: 'Flow details',
    })
    .input(type({ flowId: type('string') }))
    .output(
      type({
        id: 'string',
        name: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'workflowId?': 'string',
        'workflowVersionId?': 'string',
      }),
    ),
  getFlowRuns: oc
    .route({
      method: 'GET',
      path: '/flow-runs',
      tags: ['Workflow Flows'],
      summary: 'List flow runs',
      description:
        'List flow runs that match the provided filters. If no filters are provided, all flow runs accessible by the authenticated user are returned.',
      successDescription: 'List of flow runs',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'flowId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'pending' | 'running' | 'succeeded' | 'failed' | 'canceled' | 'paused' | 'suspended' | 'sleeping'",
            ).describe('The status of a flow run.'),
          ).array(),
        ),
        'ownerId?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(FlowRunWithCursorSchema).array()),
  postFlowRuns: oc
    .route({
      method: 'POST',
      path: '/flow-runs',
      tags: ['Workflow Flows'],
      summary: 'Start flow run',
      description:
        'Starts a run of the workflow flow with the provided slug, passing the provided input data.',
      successStatus: 202,
      successDescription: 'Flow run started',
    })
    .input(
      type({
        flow: type('string')
          .and(/\S/)
          .describe(
            'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          ),
        input: type(type('unknown[]').describe('Positional arguments passed to the flow function'))
          .or(
            type({ '[string]': 'unknown' }).describe(
              'Named parameters passed to the flow function as keyword arguments',
            ),
          )
          .describe(
            'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
          ),
        'idempotencyKey?':
          Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
      }),
    )
    .output(
      type({
        id: 'string',
        flowId: 'string',
        status: Paths1flowRunsGetParameters4SchemaItems,
        'startedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getFlowRunsFlowRunId: oc
    .route({
      method: 'GET',
      path: '/flow-runs/{flowRunId}',
      tags: ['Workflow Flows'],
      summary: 'Retrieve flow run',
      description: 'Retrieve the flow run with the provided ID, including its input and results.',
      successDescription: 'Flow run details',
    })
    .input(type({ flowRunId: type('string') }))
    .output(
      type({
        id: 'string',
        flowId: 'string',
        status: Paths1flowRunsGetParameters4SchemaItems,
        'startedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        input: Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
        results: 'unknown[]',
        'error?': type('string').describe('Error message if the flow run failed.'),
        'errorDetails?': type({
          code: "'flow_determinism_error' | 'flow_step_limit_exceeded' | 'flow_payload_too_large' | 'flow_history_too_large'",
          message: 'string',
          'seq?': 'number.integer',
          'subKey?': 'string',
          'flowAttempt?': 'number.integer',
          'kind?': "'input_hash' | 'type' | 'unknown_type'",
          'expected?': 'string',
          'actual?': 'string',
          'limit?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'value?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
        attempts: type(
          type({
            attempt: type('number.integer').describe('The 0-indexed attempt number.'),
            status: Paths1flowRunsGetParameters4SchemaItems,
            'startedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'completedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'error?': type('string').describe('Error message if the attempt failed.'),
          }),
        )
          .array()
          .describe(
            "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
          ),
      }),
    ),
  deleteFlowRunsFlowRunId: oc
    .route({
      method: 'DELETE',
      path: '/flow-runs/{flowRunId}',
      tags: ['Workflow Flows'],
      summary: 'Cancel flow run',
      description: 'Cancel a running flow run with the provided ID.',
      successStatus: 204,
      successDescription: 'Flow run canceled',
    })
    .input(type({ flowRunId: type('string') })),
  postFlowRunsFlowRunIdSignalsChannelName: oc
    .route({
      method: 'POST',
      path: '/flow-runs/{flowRunId}/signals/{channelName}',
      tags: ['Workflow Flows'],
      summary: 'Deliver flow run signal',
      description:
        "Deliver a signal to an active flow run on the provided channel. The flow receives the signal's payload when it waits on that channel. Returns 404 if the flow run doesn't exist, and 409 if it has already finished.",
      successStatus: 201,
      successDescription: 'Signal delivered',
    })
    .input(
      type({
        channelName: type('string')
          .and(/^[A-Za-z0-9 ._-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'payload?': type('unknown | null').describe(
          'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
        ),
      }),
    )
    .output(
      type({
        flowRunId: 'string',
        channelName: 'string',
        id: type('string').describe('The ID of the delivered signal.'),
      }),
    ),
  getFlowRunsFlowRunIdSteps: oc
    .route({
      method: 'GET',
      path: '/flow-runs/{flowRunId}/steps',
      tags: ['Workflow Flows'],
      summary: 'List flow run steps',
      description:
        'List the steps a flow run has recorded, in the order the flow started them. A page can hold fewer than `limit` steps and still have more after it, so page until `hasMore` is false.',
      successDescription: 'Page of flow run steps',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(
      type({
        steps: type(
          type({
            seq: type('number.integer >= 0').describe(
              "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
            ),
            stepKey: type('string').describe("The SDK's key for the step."),
            'name?': type('string').describe(
              "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
            ),
            type: Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
            status:
              Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
            startedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'completedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'wakeAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('For sleep steps, when the sleep ends.'),
            'childTaskRunId?': type('string').describe(
              'For detached steps, the ID of the task run the step started.',
            ),
          }),
        ).array(),
        'cursor?': type('string').describe(
          'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
        ),
        hasMore: type('boolean').describe('Whether another page of steps follows this one.'),
      }),
    ),
  getFlowRunsFlowRunIdStepsStepSeq: oc
    .route({
      method: 'GET',
      path: '/flow-runs/{flowRunId}/steps/{stepSeq}',
      tags: ['Workflow Flows'],
      summary: 'Retrieve flow run step',
      description:
        'Retrieve a single step of a flow run, including its input, result and error. A sequence number can cover more than one step, so pass the `stepKey` the step listing reported to address one of those.',
      successDescription: 'Flow run step details',
    })
    .input(
      type({
        stepSeq: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'stepKey?': type('string'),
        'includeAttempts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'failedAttempts?': type(
          Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
        ).array(),
        seq: type('number.integer >= 0').describe(
          "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
        ),
        stepKey: type('string').describe("The SDK's key for the step."),
        'name?': type('string').describe(
          "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
        ),
        type: type("'inline' | 'detached' | 'sleep'").describe(
          "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
        ),
        status: type("'running' | 'succeeded' | 'failed'").describe(
          '`running` until the step records an outcome, then `succeeded` or `failed`.',
        ),
        startedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'wakeAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('For sleep steps, when the sleep ends.'),
        'childTaskRunId?': type('string').describe(
          'For detached steps, the ID of the task run the step started.',
        ),
        'input?': type('unknown').describe(
          "The step's input. For detached steps, the input of the child task run.",
        ),
        'result?': type('unknown | null').describe(
          "The step's result. Present only when the step succeeded; null when the step returned no value.",
        ),
        'error?': type('string').describe('Error message if the step failed.'),
      }),
    ),
  getFlowRunsFlowRunIdStepsStepSeqAttemptsAttempt: oc
    .route({
      method: 'GET',
      path: '/flow-runs/{flowRunId}/steps/{stepSeq}/attempts/{attempt}',
      tags: ['Workflow Flows'],
      summary: 'Retrieve recorded failed step attempt',
      successDescription: 'Flow run step details',
    })
    .input(
      type({
        attempt: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
      }),
    )
    .output(
      type(
        type({
          attempt: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
          flowAttempt: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
          startedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          completedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'retryAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ).and(type({ error: 'string' })),
    ),
  getSandboxes: oc
    .route({
      method: 'GET',
      path: '/sandboxes',
      tags: ['Sandboxes'],
      summary: 'List sandboxes',
      description:
        'List sandboxes in a workspace. Each request must specify one workspace. Sandboxes run in the region of their sandbox group.\n',
    })
    .input(
      type({
        ownerId: type('string'),
        'sandboxGroupId?': type('string')
          .and(/^sbg-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox group.'),
        'name?': type('string'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'status?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'creating' | 'running' | 'suspending' | 'suspended' | 'resuming' | 'errored' | 'terminated'",
              ).describe("The sandbox's current status."),
            ).array(),
          ),
        ),
      }),
    )
    .output(type(SandboxWithCursorSchema).array()),
  postSandboxes: oc
    .route({
      method: 'POST',
      path: '/sandboxes',
      tags: ['Sandboxes'],
      summary: 'Create sandbox',
      description:
        'Create a sandbox and return its initial state. The sandbox might still be starting when the response is returned. To use a saved snapshot or custom image, provide `snapshotId`, `snapshotName`, `buildId`, or `buildName`.\n',
      successStatus: 201,
      successDescription: 'The sandbox was created. Returns its initial state.',
    })
    .input(
      type({
        ownerId: type('string').describe('The ID of the workspace the sandbox belongs to.'),
        'sandboxGroupId?': Paths1sandboxesGetParameters1Schema.describe(
          "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
          ),
        'networkPolicy?': type({
          'type?': type("'allow-all' | 'deny-all' | 'allow-list'")
            .describe(
              'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
            )
            .describe(
              "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
            ),
          'default?':
            Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0.describe(
              'A deprecated alias for `type`. Use `type` instead.',
            ),
          'rules?': type(
            type(
              type({
                domain: type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'),
                  )
                  .describe(
                    'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                  ),
                'protocol?': type("'https'").describe(
                  'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
                ),
              }).describe(
                'A destination that sandboxes can access when the network policy is `allow-list`.',
              ),
            ).array(),
          )
            .and(type('unknown[] <= 100'))
            .describe(
              'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
            ),
        }).describe(
          'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
        ),
        'plan?': type(
          type("'starter' | 'standard' | 'pro' | '1c-2g' | '2c-4g' | '4c-8g' | '8c-16g'").describe(
            'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
          ),
        )
          .or('string')
          .describe('The compute plan for the sandbox. See `sandboxPlan` for known values.'),
        'timeoutSeconds?': type('number.integer').describe(
          "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
        ),
        'idleTimeoutSeconds?': type('number.integer >= 0 & number.integer <= 86400').describe(
          "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
        ),
        'env?': type({ '[string]': 'string' }).describe(
          'The environment variables to set when creating the sandbox.',
        ),
        'snapshotId?':
          Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema.describe(
            "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
          ),
        'snapshotName?':
          Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName.describe(
            'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
          ),
        'buildId?': Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema.describe(
          'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
        ),
        'buildName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
          ),
      }).describe(
        'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
      ),
    )
    .output(
      type(
        type({
          id: Paths1sandboxes1SandboxIdParameters0Schema,
          'name?': type('string | null').describe('The label set when the sandbox was created.'),
          'sandboxGroupId?': Paths1sandboxesGetParameters1Schema.describe(
            'The ID of the sandbox group this sandbox belongs to.',
          ),
          status: Paths1sandboxesGetParameters5SchemaItems,
          plan: type(
            Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
          )
            .or('string')
            .describe("The sandbox's compute plan. See `sandboxPlan` for known values."),
          networkPolicy: type({
            type: Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0.describe(
              'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
            ),
            'default?':
              Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0.describe(
                'A deprecated alias for `type`, returned with the same value. Read `type` instead.',
              ),
            'rules?': type(
              type(
                Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesRulesItems,
              ).array(),
            )
              .and(type('unknown[] <= 100'))
              .describe(
                'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
              ),
          }).describe('The policy that controls outbound traffic from the sandbox.'),
          region: type('string').describe('The Render region where the sandbox runs.'),
          timeoutSeconds: type('number.integer').describe(
            'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
          ),
          idleTimeoutSeconds: type('number.integer').describe(
            'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
          ),
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp when the sandbox was created, in ISO 8601 format.'),
          'terminatedAt?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
            ),
        }).describe(
          'An isolated compute environment for running code, executing commands, and transferring files.',
        ),
      ).and(type({})),
    ),
  getSandboxGroups: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups',
      tags: ['Sandboxes'],
      summary: 'List sandbox groups',
      description:
        "List sandbox groups in a workspace, newest first. Returns up to 20 groups by default, with a maximum of 100. To fetch the next page, pass the last result's cursor as `cursor`. Continue until the response is empty.\n",
    })
    .input(
      type({
        ownerId: type('string'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(type(SandboxGroupWithCursorSchema).array()),
  postSandboxGroups: oc
    .route({
      method: 'POST',
      path: '/sandbox-groups',
      tags: ['Sandboxes'],
      summary: 'Create sandbox group',
      description: 'Create a sandbox group. The first group in a workspace becomes its default.',
      successStatus: 201,
      successDescription: 'Sandbox group created.',
    })
    .input(
      type({
        ownerId: type('string').describe('The ID of the workspace to create the sandbox group in.'),
        name: type('string').describe(
          "The sandbox group's name. Must be unique within the workspace.",
        ),
        'region?': type('string').describe(
          "The Render region where the group's sandboxes run. Defaults to `oregon`.",
        ),
        'environmentId?': type('string').describe(
          "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
        ),
      }).describe('The sandbox group to create.'),
    )
    .output(
      type({
        id: Paths1sandboxesGetParameters1Schema,
        ownerId: type('string').describe('The ID of the workspace this group belongs to.'),
        name: type('string').describe("The sandbox group's name."),
        region: type('string').describe("The Render region where the group's sandboxes run."),
        isDefault: type('boolean').describe(
          "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
        ),
        'environmentId?': type('string | null').describe(
          "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
        ),
        concurrencyLimit: type('number.integer >= 1').describe(
          "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
        ),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when the sandbox group was created, in ISO 8601 format.'),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when the sandbox group was last updated, in ISO 8601 format.'),
      }).describe(
        'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
      ),
    ),
  getSandboxesSandboxId: oc
    .route({
      method: 'GET',
      path: '/sandboxes/{sandboxId}',
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox',
      description: 'Retrieve the sandbox with the provided ID.',
    })
    .input(
      type({
        sandboxId: type('string')
          .and(/^sbx-[0-9a-v]{25}$/)
          .describe('The ID of the sandbox.'),
        'ownerId?': type('string'),
      }),
    )
    .output(Paths1sandboxesPostResponses201ContentApplication1jsonSchema),
  getSandboxesSandboxIdExecs: oc
    .route({
      method: 'GET',
      path: '/sandboxes/{sandboxId}/execs',
      tags: ['Sandboxes'],
      summary: 'List executions',
      description: 'List execution records for the sandbox, ordered by start time, newest first.',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    )
    .output(type(ExecutionWithCursorSchema).array()),
  getSandboxesSandboxIdExecsExecId: oc
    .route({
      method: 'GET',
      path: '/sandboxes/{sandboxId}/execs/{execId}',
      tags: ['Sandboxes'],
      summary: 'Retrieve execution',
      description: 'Retrieve one execution record for the sandbox.',
    })
    .input(
      type({
        execId: type('string')
          .and(/^exe-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox execution.'),
      }),
    )
    .output(
      type({
        id: Paths1sandboxes1SandboxId1execs1ExecIdParameters1Schema,
        sandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
        type: type("'runs' | 'files'").describe(
          'Whether the execution is a command run or a file transfer.',
        ),
        operation: type("'sync' | 'stream' | 'upload' | 'download'").describe(
          'The command run or file transfer operation authorized by the connect token.',
        ),
        'command?': type('string').describe(
          'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
        ),
        userId: type('string').describe('The ID of the user the execution token was created for.'),
        startedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when the execution token was created, in ISO 8601 format.'),
        'stoppedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
        ),
        'exitCode?': type('number.integer').describe(
          'The execution exit code. Omitted until a result is available.',
        ),
      }).describe(
        'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
      ),
    ),
  postSandboxesSandboxIdTerminate: oc.route({
    method: 'POST',
    path: '/sandboxes/{sandboxId}/terminate',
    tags: ['Sandboxes'],
    summary: 'Terminate sandbox',
    description:
      'Terminate the sandbox with the provided ID. Returns HTTP 204 even if the sandbox is already terminated. You can also terminate a sandbox while it is starting (`creating`).\n',
    successStatus: 204,
    successDescription: 'The sandbox was terminated or was already terminated.',
  }),
  postSandboxesSandboxIdSuspend: oc.route({
    method: 'POST',
    path: '/sandboxes/{sandboxId}/suspend',
    tags: ['Sandboxes'],
    summary: 'Suspend sandbox',
    description:
      'Suspend the running sandbox with the provided ID. Returns HTTP 202 after the sandbox starts suspending, or if it is already `suspending` or `suspended`. Retrieve the sandbox until its status is `suspended`. Open commands and connections end. The next connection resumes the sandbox.\n',
    successStatus: 202,
    successDescription: 'The sandbox is suspending or is already suspended.',
  }),
  postSandboxesSandboxIdSnapshots: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxId}/snapshots',
      tags: ['Sandboxes'],
      summary: 'Create sandbox snapshot',
      description:
        'Capture a snapshot of a running sandbox. Returns HTTP 202 with the snapshot in `creating` status. Retrieve the snapshot until its status is `available` or `failed`. The sandbox continues running, with a brief pause when capturing a runtime snapshot.\n',
      successStatus: 202,
      successDescription:
        'The snapshot capture was accepted. Returns the snapshot in `creating` status.',
    })
    .input(
      type({
        'kind?':
          Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind.describe(
            'The state to capture in the snapshot. Defaults to `runtime`.',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
          ),
        'ttlSeconds?': type('number.integer >= 0').describe(
          "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
        ),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
        ),
      }).describe('The settings for the sandbox snapshot to capture.'),
    )
    .output(
      type({
        id: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
        sandboxGroupId: Paths1sandboxesGetParameters1Schema,
        sourceSandboxId: Paths1sandboxes1SandboxIdParameters0Schema.describe(
          'The ID of the sandbox this snapshot was captured from, recorded for reference.',
        ),
        'name?': type(
          Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
        )
          .or('null')
          .describe(
            'The name assigned when the snapshot was created. Cannot be changed. Null if no name was provided.',
          ),
        kind: type("'filesystem' | 'runtime'").describe(
          'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
        ),
        status: Paths1sandboxGroups1SandboxGroupId1snapshotsGetParameters4SchemaItems,
        plan: type(Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0)
          .or('string')
          .describe(
            "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
          ),
        requestedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when the snapshot was requested, in ISO 8601 format.'),
        'capturedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
          ),
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
        ),
        'ttlSeconds?': type('number.integer >= 0').describe(
          "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
        ),
        'sizeBytes?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The size of the snapshot, in bytes. Null until the snapshot is `available`.'),
        'error?': type('string | null').describe(
          'The reason the snapshot failed. Null unless its status is `failed`.',
        ),
      }).describe(
        'A saved filesystem or runtime state that can be used to create another sandbox.',
      ),
    ),
  getSandboxGroupsSandboxGroupId: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}',
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox group',
      description: 'Retrieve a sandbox group by ID.',
    })
    .input(type({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }))
    .output(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema),
  patchSandboxGroupsSandboxGroupId: oc
    .route({
      method: 'PATCH',
      path: '/sandbox-groups/{sandboxGroupId}',
      tags: ['Sandboxes'],
      summary: 'Update sandbox group',
      description:
        "Update a sandbox group's concurrency limit. The response contains the effective limit after applying Render's limit for the workspace.\n",
      successDescription: 'Sandbox group updated.',
    })
    .input(
      type({
        sandboxGroupId: Paths1sandboxesGetParameters1Schema,
        concurrencyLimit: type('number.integer >= 1').describe(
          "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
        ),
      }),
    )
    .output(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema),
  getSandboxGroupsSandboxGroupIdCredentials: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}/credentials',
      tags: ['Sandboxes'],
      summary: 'List sandbox group credentials',
      description:
        'List credentials in the sandbox group, sorted by credential ID. Returns credential settings and metadata. These endpoints do not return secret values, including to admins.\n',
    })
    .output(
      type(
        type(
          Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
        ).array(),
      ).and(type('unknown[] <= 25')),
    ),
  postSandboxGroupsSandboxGroupIdCredentials: oc
    .route({
      method: 'POST',
      path: '/sandbox-groups/{sandboxGroupId}/credentials',
      tags: ['Sandboxes'],
      summary: 'Create sandbox group credential',
      description:
        'Configure a credential for injection into matching outbound HTTPS requests from sandboxes in this group. Requires an admin. You assign the credential ID.\n\nEach group supports up to 25 credentials. Current credential settings and secret values have a combined serialized size limit of 200 KiB (204800 bytes). Render retains the current configuration and three distinct prior configurations per credential, with a total storage limit of 1 MiB including version metadata.\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n',
      successStatus: 201,
      successDescription: 'The credential configuration was saved.',
    })
    .input(
      type({
        id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
        domain: type('string').describe(
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
        ),
        value: type('string')
          .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
          .describe('The secret value to store, up to 5 KiB (5120 UTF-8 bytes).'),
        'enabled?': type('boolean').describe(
          'Whether this credential is enabled for injection. Defaults to `true`.',
        ),
        'methods?': type('string[]').describe(
          'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
        ),
        'paths?': type('string[]').describe(
          'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
        ),
        injection: type({
          type: type("'header' | 'basic' | 'cookie' | 'query'").describe(
            'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
          ),
          'name?': type('string').describe(
            'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
          ),
          'template?': type('string').describe(
            'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
          ),
        }).describe(
          'Settings for injecting the secret value into matching outbound HTTPS requests.',
        ),
      }).describe(
        'The credential configuration to create, including request matching and injection settings.',
      ),
    )
    .output(
      type({
        id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
        domain: type('string').describe(
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
        ),
        'version?':
          Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
        enabled: type('boolean').describe('Whether this credential is enabled for injection.'),
        methods: type('string[]').describe(
          'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
        ),
        paths: type('string[]').describe(
          'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
        ),
        injection:
          Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
      }).describe(
        'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
      ),
    ),
  getSandboxGroupsSandboxGroupIdCredentialsCredentialId: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox group credential',
      description:
        'Retrieve the settings and metadata for a credential in this sandbox group. These endpoints do not return secret values, including to admins.\n',
    })
    .input(
      type({
        credentialId: type('string')
          .and(/^[A-Za-z0-9._~-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
      }),
    )
    .output(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    ),
  deleteSandboxGroupsSandboxGroupIdCredentialsCredentialId: oc
    .route({
      method: 'DELETE',
      path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
      tags: ['Sandboxes'],
      summary: 'Delete sandbox group credential',
      description:
        'Delete a credential from the sandbox group. Requires an admin. Repeated delete requests are accepted, including if the credential is already absent.\n',
      successStatus: 202,
      successDescription: 'The credential deletion was accepted.',
    })
    .input(
      type({
        credentialId: type('string')
          .and(/^[A-Za-z0-9._~-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
      }),
    ),
  patchSandboxGroupsSandboxGroupIdCredentialsCredentialId: oc
    .route({
      method: 'PATCH',
      path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
      tags: ['Sandboxes'],
      summary: 'Update sandbox group credential',
      description:
        'Update a credential. Developers can change `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nOmitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. An empty `methods` or `paths` list removes that filter. Providing `value` creates a new version. The combined serialized size of current credential settings and secret values in the group must remain within 200 KiB (204800 bytes).\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n',
      successDescription: 'The credential configuration was saved.',
    })
    .input(
      type({
        credentialId: type('string')
          .and(/^[A-Za-z0-9._~-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
        'value?': type('string')
          .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
          .describe(
            'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
          ),
        'domain?': type('string').describe(
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
        ),
        'enabled?': type('boolean').describe(
          'Whether this credential is enabled for injection. Omit to preserve the current setting.',
        ),
        'methods?': type('string[]').describe(
          'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
        ),
        'paths?': type('string[]').describe(
          'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
        ),
        'injection?':
          Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
      }),
    )
    .output(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    ),
  getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}/versions',
      tags: ['Sandboxes'],
      summary: 'List sandbox credential versions',
      description:
        'List retained credential versions, newest version ID first. Versions with identical settings and secret values share a fingerprint.\n\nRender retains the current configuration and the three distinct prior configurations most recently active. When an older configuration is removed, all versions that refer to it are also removed. These endpoints do not return secret values.\n',
    })
    .output(
      type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
            ),
          updatedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp when this credential version was created, in ISO 8601 format.'),
          updatedBy: type('string').describe(
            'The ID of the authenticated identity that created this credential version.',
          ),
          fingerprint: type('string')
            .and(/^[0-9a-f]{64}$/)
            .describe(
              'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
            ),
          'restoredFromVersionId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
            ),
        }).describe(
          'Metadata for a credential version. These endpoints do not return secret values.',
        ),
      ).array(),
    ),
  postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore: oc
    .route({
      method: 'POST',
      path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}/restore',
      tags: ['Sandboxes'],
      summary: 'Restore sandbox credential configuration',
      description:
        'Restore a retained credential version, including its routing settings, injection settings, and secret value, as a new current version. Requires an admin.\n\nThe new version has a higher ID, records who restored it and when, and identifies the source in `restoredFromVersionId`. Its fingerprint matches the source version. Render retains the current configuration and the three distinct prior configurations most recently active. Removing an older configuration also removes all versions that refer to it.\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n\nThese endpoints do not return secret values.\n',
      successDescription: 'The credential configuration was saved.',
    })
    .input(
      type({
        versionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('The ID of a retained credential version to restore as a new current version.'),
      }).describe('The retained credential version to restore.'),
    )
    .output(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    ),
  getSandboxGroupsSandboxGroupIdBuilds: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}/builds',
      tags: ['Sandboxes'],
      summary: 'List sandbox builds',
      description: 'List builds in a sandbox group, newest first.',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'name?': type('string'),
        'status?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type("'pending' | 'running' | 'succeeded' | 'failed'").describe(
                "The sandbox build's current status.",
              ),
            ).array(),
          ),
        ),
      }),
    )
    .output(type(SandboxBuildWithCursorSchema).array()),
  postSandboxGroupsSandboxGroupIdBuilds: oc
    .route({
      method: 'POST',
      path: '/sandbox-groups/{sandboxGroupId}/builds',
      tags: ['Sandboxes'],
      summary: 'Create sandbox build',
      description:
        'Start converting an OCI container image into an image that sandboxes can use. New builds run asynchronously. Retrieve the build until its status is `succeeded` or `failed`. After it succeeds, provide its ID as `buildId` when creating a sandbox.\n\nIf the group already has a pending, running, or succeeded build for the same name and image digest, Render returns that build. Retrying a failed build starts a new build.\n',
      successStatus: 201,
      successDescription:
        'The build was created, or a matching build was returned. Conversion may still be in progress.',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
          ),
        sourceImage: type('string').describe(
          'The container image to convert, specified by tag or digest.',
        ),
        'registryCredential?': type({
          username: type('string').describe(
            'The username used to authenticate with the image registry.',
          ),
          password: type('string').describe(
            'The password used to authenticate with the image registry.',
          ),
        }).describe(
          'Credentials used to pull `sourceImage` from a private registry for this build.',
        ),
      }).describe('The source container image and settings for the sandbox build.'),
    )
    .output(
      type({
        id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
        sandboxGroupId: Paths1sandboxesGetParameters1Schema,
        name: type('string').describe(
          'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
        ),
        source: type({
          repository: type('string').describe(
            'The registry and repository path containing the source image.',
          ),
          image: type('string').describe('The name of the source image.'),
          reference: type('string').describe(
            'The tag or digest identifying the source image version.',
          ),
        }).describe('The source container image used for this build.'),
        sourceDigest: type('string').describe(
          'The digest of the source image converted by this build.',
        ),
        status: Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems,
        'failureReason?': type('string | null').describe(
          'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
        ),
        'failureCode?': type('string | null').describe(
          'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
        ),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when the sandbox build was created, in ISO 8601 format.'),
        'finishedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
          ),
      }).describe('A build that converts a container image into an image that sandboxes can use.'),
    ),
  getSandboxGroupsSandboxGroupIdBuildsBuildId: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}/builds/{buildId}',
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox build',
      description: 'Retrieve a build by ID.',
    })
    .input(
      type({
        buildId: type('string')
          .and(/^sbb-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox build.'),
      }),
    )
    .output(Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema),
  deleteSandboxGroupsSandboxGroupIdBuildsBuildId: oc
    .route({
      method: 'DELETE',
      path: '/sandbox-groups/{sandboxGroupId}/builds/{buildId}',
      tags: ['Sandboxes'],
      summary: 'Delete sandbox build',
      description:
        'Delete a build of a sandbox image. The build no longer appears in lists and cannot be retrieved or used to create sandboxes, including by image name. Repeated requests to delete the build return HTTP 204.\n',
      successStatus: 204,
      successDescription: 'The build was deleted or was already deleted.',
    })
    .input(
      type({
        buildId: type('string')
          .and(/^sbb-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox build.'),
      }),
    ),
  getSandboxGroupsSandboxGroupIdSnapshots: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}/snapshots',
      tags: ['Sandboxes'],
      summary: 'List sandbox snapshots',
      description:
        'List snapshots in a sandbox group, newest first. Excludes expired and deleted snapshots.\n',
    })
    .input(
      type({
        ownerId: type('string'),
        'name?': type('string'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'status?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type("'creating' | 'available' | 'failed'").describe(
                "The snapshot's current status.",
              ),
            ).array(),
          ),
        ),
      }),
    )
    .output(type(SandboxSnapshotWithCursorSchema).array()),
  getSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}/snapshots/{snapshotId}',
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox snapshot',
      description: 'Retrieve a snapshot by ID.',
    })
    .input(
      type({
        snapshotId: type('string')
          .and(/^snp-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox snapshot.'),
        'ownerId?': type('string'),
      }),
    )
    .output(Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema),
  deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: oc
    .route({
      method: 'DELETE',
      path: '/sandbox-groups/{sandboxGroupId}/snapshots/{snapshotId}',
      tags: ['Sandboxes'],
      summary: 'Delete sandbox snapshot',
      description:
        'Delete a snapshot. Sandboxes created from it are not affected. Returns HTTP 204 if the snapshot is already deleted or expired.\n',
      successStatus: 204,
      successDescription: 'The snapshot was deleted, was already deleted, or has expired.',
    })
    .input(
      type({
        snapshotId: type('string')
          .and(/^snp-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox snapshot.'),
      }),
    ),
  postSandboxesSandboxIdRunsOperationToken: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxId}/runs/{operation}/token',
      tags: ['Sandboxes'],
      summary: 'Create a connect token for a sandbox run',
      description:
        'Create a short-lived connect token for a command run in this sandbox. Send the command to the URL in the response, using the token as the bearer token. The token authorizes only the requested operation.\n',
      successStatus: 201,
      successDescription: 'The connect token was created.',
    })
    .input(type({ operation: type("'sync' | 'stream'") }))
    .output(
      type({
        executionId: type('string').describe('The ID of the sandbox execution.'),
        token: type('string').describe(
          'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
        ),
        uri: type('string.url').describe(
          'The URL to send the authorized command run or file transfer request to.',
        ),
        method: type('string').describe(
          'The HTTP method to use when sending the request to `uri`.',
        ),
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
        ),
      }).describe(
        'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
      ),
    ),
  postSandboxesSandboxIdFilesOperationToken: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxId}/files/{operation}/token',
      tags: ['Sandboxes'],
      summary: 'Mint a connect token for a sandbox file transfer',
      description:
        'Create a short-lived connect token for a file upload or download. Transfer the file directly to or from the URL in the response, using the token as the bearer token. The token authorizes only the specified sandbox, operation, and path. Its expiration time is returned in `expiresAt`.\n\nUse `application/octet-stream` for a single file or `application/x-tar` for a directory archive. For gzip compression, also set `Content-Encoding: gzip`. Directory downloads return `application/x-tar` with `Content-Encoding: gzip`.\n',
      successStatus: 201,
      successDescription: 'The connect token was created.',
    })
    .input(type({ operation: type("'upload' | 'download'"), path: type('string') }))
    .output(
      Paths1sandboxes1SandboxId1runs1Operation1tokenPostResponses201ContentApplication1jsonSchema,
    ),
}
