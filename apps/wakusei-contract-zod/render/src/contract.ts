import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(BlueprintWithCursorSchema)),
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
      z.object({
        valid: z
          .boolean()
          .meta({
            description:
              'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
          }),
        errors: z
          .array(
            z.object({
              path: z
                .string()
                .meta({
                  description: 'The path to the field with the error (e.g., `services[0].plan`)',
                })
                .exactOptional(),
              error: z.string().meta({ description: 'The error message' }),
              line: z
                .int()
                .meta({ description: 'The line number in the YAML file (1-indexed)' })
                .exactOptional(),
              column: z
                .int()
                .meta({ description: 'The column number in the YAML file (1-indexed)' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'A list of validation errors. Only present if `valid` is `false`.' })
          .exactOptional(),
        plan: z
          .object({
            services: z
              .array(z.string())
              .meta({
                description:
                  'The names of services that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            databases: z
              .array(z.string())
              .meta({
                description:
                  'The names of Render Postgres databases that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            keyValue: z
              .array(z.string())
              .meta({
                description:
                  'The names of Render Key Value instances that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            envGroups: z
              .array(z.string())
              .meta({
                description:
                  'The names of environment groups that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            workflows: z
              .array(z.string())
              .meta({
                description:
                  'The names of workflows that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            totalActions: z
              .int()
              .meta({
                description:
                  'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
          })
          .exactOptional(),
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
    .input(
      z.object({
        ownerId: z.string(),
        userId: z
          .string()
          .regex(/^usr-[0-9a-v]{20}$/)
          .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
      }),
    ),
  patchOwnersOwnerIdMembersUserId: oc
    .route({
      method: 'PATCH',
      path: '/owners/{ownerId}/members/{userId}',
      tags: ['Workspaces'],
      summary: 'Update workspace member role',
      description: 'Update the role of an existing workspace member.\n',
    })
    .input(
      z.object({
        ownerId: z.string(),
        userId: z
          .string()
          .regex(/^usr-[0-9a-v]{20}$/)
          .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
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
    .input(
      z.object({
        blueprintId: z
          .string()
          .regex(/^exs-[0-9a-z]{20}$/)
          .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .output(
      z.object({
        id: Paths1blueprints1BlueprintIdParameters0Schema,
        ownerId: z.string().meta({ description: 'ID of the workspace that owns this Blueprint.' }),
        name: z.string(),
        status: z
          .enum(['created', 'paused', 'in_sync', 'syncing', 'error'])
          .meta({
            description: 'A Blueprint has status `created` until its first Sync is approved.',
          }),
        autoSync: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
        ),
        repo: z.string(),
        branch: z.string(),
        path: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
        ),
        lastSync: z.iso.datetime({ offset: true }).exactOptional(),
        resources: z.array(
          z.object({
            id: z.string(),
            name: z.string(),
            type: z
              .enum([
                'static_site',
                'web_service',
                'private_service',
                'background_worker',
                'cron_job',
                'redis',
                'key_value',
                'postgres',
                'environment_group',
                'build_source',
                'workflow',
              ])
              .meta({ description: 'type of the resource (ex. web_service or postgres)' }),
          }),
        ),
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
    .input(
      z.object({
        blueprintId: z
          .string()
          .regex(/^exs-[0-9a-z]{20}$/)
          .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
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
      z.object({
        blueprintId: z
          .string()
          .regex(/^exs-[0-9a-z]{20}$/)
          .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
        name: z.string().exactOptional(),
        autoSync: z
          .boolean()
          .meta({
            description:
              'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description: 'Path to the Blueprint file in the repository',
            examples: ['render.yaml'],
          })
          .exactOptional(),
        branch: z
          .string()
          .min(1)
          .meta({
            description:
              'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: Paths1blueprints1BlueprintIdParameters0Schema,
        ownerId: z.string().meta({ description: 'ID of the workspace that owns this Blueprint.' }),
        name: z.string(),
        status: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        autoSync: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
        ),
        repo: z.string(),
        branch: z.string(),
        path: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
        ),
        lastSync: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(SyncWithCursorSchema)),
  getDedicatedIps: oc
    .route({
      method: 'GET',
      path: '/dedicated-ips',
      tags: ['Dedicated IPs'],
      summary: 'List dedicated IPs',
      description: 'List dedicated IP sets for a workspace.\n',
    })
    .input(z.object({ ownerId: z.string(), environmentId: z.string().exactOptional() }))
    .output(z.array(DedicatedIPSchema)),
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
    .input(z.object({ dedicatedIpId: z.string() }))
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
    .input(z.object({ dedicatedIpId: z.string() })),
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
      z.object({
        dedicatedIpId: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        environmentIds: z.array(z.string()).exactOptional(),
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
      z.object({
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        diskId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(Paths1disks1DiskIdParameters0Schema),
          )
          .exactOptional(),
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        serviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(DiskWithCursorSchema)),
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
      z.object({ name: z.string(), sizeGB: z.int(), mountPath: z.string(), serviceId: z.string() }),
    )
    .output(
      z.object({
        id: Paths1disks1DiskIdParameters0Schema,
        name: z.string(),
        sizeGB: z.int(),
        mountPath: z.string(),
        serviceId: z.string().exactOptional(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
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
    .input(
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    )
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
    .input(
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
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
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
        name: z.string().exactOptional(),
        sizeGB: z.int().exactOptional(),
        mountPath: z.string().exactOptional(),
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
    .input(z.object({ diskId: z.string() }))
    .output(z.array(DiskSnapshotSchema)),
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
      z.object({
        diskId: z.string(),
        snapshotKey: z.string(),
        instanceId: InstanceIdSchema.exactOptional(),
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
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        email: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(OwnerWithCursorSchema)),
  getOwnersOwnerId: oc
    .route({
      method: 'GET',
      path: '/owners/{ownerId}',
      tags: ['Workspaces'],
      summary: 'Retrieve workspace',
      description:
        "Retrieve the workspace with the provided ID.\n\nWorkspace IDs start with `tea-`. If you provide a user ID (starts with `own-`), this endpoint returns the user's default workspace.\n",
    })
    .input(z.object({ ownerId: z.string() }))
    .output(OwnerSchema),
  getOwnersOwnerIdMembers: oc
    .route({
      method: 'GET',
      path: '/owners/{ownerId}/members',
      tags: ['Workspaces'],
      summary: 'List workspace members',
      description: 'Retrieves the list of users belonging to the workspace with the provided ID.\n',
    })
    .input(z.object({ ownerId: z.string() }))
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
      z.object({
        ownerId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T00:00:00Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-12-31T23:59:59Z'] })
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(AuditLogWithCursorSchema)),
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
      z.object({
        orgId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T00:00:00Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-12-31T23:59:59Z'] })
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(AuditLogWithCursorSchema)),
  getNotificationSettingsOwnersOwnerId: oc
    .route({
      method: 'GET',
      path: '/notification-settings/owners/{ownerId}',
      tags: ['Notification Settings'],
      summary: 'Retrieve notification settings',
      description:
        'Retrieve notification settings for the owner with the provided ID.\n\nNote that you provide an owner ID to this endpoint, not the ID for a particular resource.\n',
    })
    .input(z.object({ ownerId: z.string() }))
    .output(
      z.object({
        ownerId: z.string(),
        slackEnabled: z.boolean(),
        emailEnabled: z.boolean(),
        previewNotificationsEnabled: z.boolean(),
        notificationsToSend: z.lazy(
          () =>
            Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
        ),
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
      z.object({
        ownerId: z.string(),
        emailEnabled: z.boolean().exactOptional(),
        previewNotificationsEnabled: z.boolean().exactOptional(),
        notificationsToSend: z.enum(['none', 'failure', 'all']).exactOptional(),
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
      z.object({
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        serviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(NotificationOverrideWithCursorSchema)),
  getNotificationSettingsOverridesServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/notification-settings/overrides/services/{serviceId}',
      tags: ['Notification Settings'],
      summary: 'Retrieve notification override',
      description:
        'Retrieve the notification override for the service with the provided ID.\n\nNote that you provide a service ID to this endpoint, not the ID for a particular override.\n',
    })
    .input(z.object({ serviceId: z.string() }))
    .output(
      z.object({
        serviceId: z.string(),
        previewNotificationsEnabled: z.lazy(
          () =>
            Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
        ),
        notificationsToSend: z.lazy(
          () =>
            Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
        ),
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
      z.object({
        serviceId: z.string(),
        previewNotificationsEnabled: z.enum(['default', 'false', 'true']).exactOptional(),
        notificationsToSend: z.enum(['default', 'none', 'failure', 'all']).exactOptional(),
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        username: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegistryCredentialRegistrySchema),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(RegistryCredentialSchema)),
  postRegistrycredentials: oc
    .route({
      method: 'POST',
      path: '/registrycredentials',
      tags: ['Registry Credentials'],
      summary: 'Create registry credential',
      description: 'Create a new registry credential.',
    })
    .input(
      z.object({
        registry: RegistryCredentialRegistrySchema,
        name: z.string(),
        username: z.string(),
        authToken: z.string(),
        ownerId: z.string(),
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
    .input(z.object({ registryCredentialId: z.string() }))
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
    .input(z.object({ registryCredentialId: z.string() })),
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
      z.object({
        registryCredentialId: z.string(),
        registry: RegistryCredentialRegistrySchema,
        name: z.string(),
        username: z.string(),
        authToken: z.string(),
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ServiceTypeSchema),
            ),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        env: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ServiceRuntimeSchema),
            ),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
          )
          .exactOptional(),
        suspended: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['suspended', 'not_suspended'])),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        includePreviews: z.stringbool().default(true).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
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
    .input(z.object({ serviceId: z.string() }))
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
    .input(z.object({ serviceId: z.string() })),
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
      z.object({
        serviceId: z.string(),
        buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema.meta({
          description:
            'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
        }).exactOptional(),
        autoDeploy: AutoDeploySchema.exactOptional(),
        autoDeployTrigger: ServicePOSTPropertiesAutoDeployTriggerSchema.exactOptional(),
        repo: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        image: ImageSchema.exactOptional(),
        name: z.string().exactOptional(),
        buildFilter: BuildFilterSchema.exactOptional(),
        rootDir: z.string().exactOptional(),
        serviceDetails: z
          .xor([
            StaticSiteDetailsPATCHSchema,
            WebServiceDetailsPATCHSchema,
            PrivateServiceDetailsPATCHSchema,
            BackgroundWorkerDetailsPATCHSchema,
            CronJobDetailsPATCHSchema,
          ])
          .exactOptional(),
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
    .input(z.object({ serviceId: z.string() })),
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
      z.object({
        serviceId: z.string(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DeployStatusSchema),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        finishedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        finishedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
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
      z.object({
        serviceId: z.string(),
        buildId: z
          .string()
          .meta({
            description:
              'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
          })
          .exactOptional(),
        clearCache: z
          .enum(['clear', 'do_not_clear'])
          .default('do_not_clear')
          .meta({
            description:
              "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
          })
          .exactOptional(),
        commitId: z
          .string()
          .meta({
            description:
              "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
          })
          .exactOptional(),
        imageUrl: z
          .string()
          .meta({
            description:
              'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
          })
          .exactOptional(),
        deployMode: DeployModeSchema.exactOptional(),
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
    .input(z.object({ serviceId: z.string(), deployId: z.string() }))
    .output(DeploySchema),
  postServicesServiceIdDeploysDeployIdCancel: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/deploys/{deployId}/cancel',
      tags: ['Deploys'],
      summary: 'Cancel deploy',
      description: 'Cancel an in-progress deploy for a service.\n\nNot supported for cron jobs.\n',
    })
    .input(z.object({ serviceId: z.string(), deployId: z.string() }))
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
      z.object({
        serviceId: z.string(),
        deployId: z.string().meta({ description: 'The ID of the deploy to roll back to' }),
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
      z.object({
        serviceId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(EnvVarWithCursorSchema)),
  putServicesServiceIdEnvVars: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/env-vars',
      tags: ['Services'],
      summary: 'Update environment variables',
      description:
        'Replace all environment variables for a service with the provided list of environment variables.',
    })
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(EnvVarWithCursorSchema)),
  getServicesServiceIdEnvVarsEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/env-vars/{envVarKey}',
      tags: ['Services'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable for a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
    })
    .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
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
    .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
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
    .input(z.object({ serviceId: z.string(), envVarKey: z.string() })),
  getServicesServiceIdSecretFiles: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/secret-files',
      tags: ['Services'],
      summary: 'List secret files',
      description: 'List all secret files for the service with the provided ID.\n',
    })
    .input(
      z.object({
        serviceId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(SecretFileWithCursorSchema)),
  putServicesServiceIdSecretFiles: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/secret-files',
      tags: ['Services'],
      summary: 'Update secret files',
      description:
        "Replace all secret files for a service with the provided list of secret files.\n\n**Any of the service's existing secret files not included in this request will be deleted.**\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n",
    })
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(SecretFileWithCursorSchema)),
  getServicesServiceIdSecretFilesEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/secret-files/{envVarKey}',
      tags: ['Services'],
      summary: 'Retrieve secret file',
      description:
        'Retrieve a particular secret file for a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
    })
    .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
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
      z.object({
        serviceId: z.string(),
        envVarKey: z.string(),
        content: z.string().exactOptional(),
      }),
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
    .input(z.object({ serviceId: z.string(), envVarKey: z.string() })),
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
      z.object({
        serviceId: z.string(),
        type: z
          .union([
            z.enum([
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
            ]),
          ])
          .exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(ServiceEventWithCursorSchema)),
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
      z.object({
        serviceId: z.string(),
        path: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        value: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(HeaderWithCursorSchema)),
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
      z.object({
        serviceId: z.string(),
        path: z
          .string()
          .meta({
            description:
              'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
            examples: ['/static/*'],
          }),
        name: z.string().meta({ description: 'Header name', examples: ['Cache-Control'] }),
        value: z
          .string()
          .meta({ description: 'Header value', examples: ['public, max-age=604800'] }),
      }),
    )
    .output(z.object({ headers: HeaderSchema.exactOptional() })),
  putServicesServiceIdHeaders: oc
    .route({
      method: 'PUT',
      path: '/services/{serviceId}/headers',
      tags: ['Services - Headers'],
      summary: 'Replace header rules',
      description:
        "Replace all header rules for a particular service with the provided list.\n\n**This deletes all existing header rules for the service that aren't included in the request.**\n",
    })
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(HeaderSchema)),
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
    .input(z.object({ serviceId: z.string(), headerId: z.string() })),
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
      z.object({
        serviceId: z.string(),
        type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['redirect', 'rewrite'])),
            ),
          )
          .exactOptional(),
        source: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        destination: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(RouteWithCursorSchema)),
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
      z.object({
        serviceId: z.string(),
        type: RouteTypeSchema,
        source: z.string().meta({ examples: ['/:bar/foo'] }),
        destination: z.string().meta({ examples: ['/foo/:bar'] }),
        priority: z
          .int()
          .meta({
            description:
              'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
          })
          .exactOptional(),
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
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(RouteSchema)),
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
    .input(z.object({ serviceId: z.string(), routeId: z.string() })),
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
      z.object({
        serviceId: z.string(),
        routeId: z.string(),
        priority: z
          .int()
          .meta({
            description:
              'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
          }),
      }),
    )
    .output(z.object({ headers: RouteSchema.exactOptional() })),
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
      z.object({
        serviceId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        domainType: z.enum(['apex', 'subdomain']).exactOptional(),
        verificationStatus: z.enum(['verified', 'unverified']).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(CustomDomainWithCursorSchema)),
  postServicesServiceIdCustomDomains: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/custom-domains',
      tags: ['Custom Domains'],
      summary: 'Add custom domain',
      description: 'Add a custom domain to the service with the provided ID.\n',
      successStatus: 201,
    })
    .input(z.object({ serviceId: z.string(), name: z.string() }))
    .output(z.array(CustomDomainSchema)),
  getServicesServiceIdCustomDomainsCustomDomainNameOrID: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/custom-domains/{customDomainNameOrID}',
      tags: ['Custom Domains'],
      summary: 'Retrieve custom domain',
      description: 'Retrieve a particular custom domain for a particular service.\n',
    })
    .input(z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }))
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
    .input(z.object({ serviceId: z.string(), customDomainNameOrID: z.string() })),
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
    .input(z.object({ serviceId: z.string(), customDomainNameOrID: z.string() })),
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
    .input(z.object({ serviceId: z.string() })),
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
    .input(z.object({ serviceId: z.string() })),
  postServicesServiceIdRestart: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/restart',
      tags: ['Services'],
      summary: 'Restart service',
      description: 'Restart the service with the provided ID.\n\nNot supported for cron jobs.\n',
      successDescription: 'Service restarted',
    })
    .input(z.object({ serviceId: z.string() })),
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
    .input(z.object({ serviceId: z.string(), numInstances: z.int().meta({ examples: [3] }) })),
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
      z.object({
        serviceId: z.string(),
        enabled: z.boolean().default(false),
        min: z.int().meta({ description: 'The minimum number of instances for the service' }),
        max: z.int().meta({ description: 'The maximum number of instances for the service' }),
        criteria: z.object({
          cpu: z.object({
            enabled: z.boolean().default(false),
            percentage: z
              .int()
              .meta({
                description:
                  'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
              }),
          }),
          memory: z.lazy(
            () =>
              Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
          ),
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
    .input(z.object({ serviceId: z.string() })),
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
      z.object({
        serviceId: z.string(),
        imagePath: z
          .string()
          .meta({
            description:
              "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
            examples: ['docker.io/library/nginx:latest'],
          }),
        name: z
          .string()
          .meta({
            description:
              "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
            examples: ['preview'],
          })
          .exactOptional(),
        plan: PlanSchema.exactOptional(),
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
      z.object({
        serviceId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['pending', 'running', 'succeeded', 'failed', 'canceled'])),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        startedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        finishedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        finishedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(JobWithCursorSchema)),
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
      z.object({
        serviceId: z.string(),
        startCommand: z.string(),
        planId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
        serviceId: z.string().meta({ examples: ['srv-xxxxx'] }),
        startCommand: z.string().meta({ examples: ["echo 'hello world'"] }),
        planId: z.string().meta({ examples: ['plan-srv-004'] }),
        status: z
          .lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems)
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
        startedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] })
          .exactOptional(),
        finishedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] })
          .exactOptional(),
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
    .input(
      z.object({
        serviceId: z.string(),
        jobId: z
          .string()
          .regex(/^job-[0-9a-z]{20}$/)
          .meta({ examples: ['job-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .output(Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema),
  postServicesServiceIdJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/services/{serviceId}/jobs/{jobId}/cancel',
      tags: ['One-Off Jobs'],
      summary: 'Cancel running job',
      description: 'Cancel a particular one-off job for a particular service.\n',
    })
    .input(z.object({ serviceId: z.string() }))
    .output(Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema),
  getServicesServiceIdInstances: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/instances',
      tags: ['Services'],
      summary: 'List instances',
      description: 'List instances for the provided service.',
    })
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(ServiceInstanceSchema)),
  getServicesServiceIdOutboundIps: oc
    .route({
      method: 'GET',
      path: '/services/{serviceId}/outbound-ips',
      tags: ['Services'],
      summary: 'Retrieve service outbound IPs',
      description:
        "Retrieve the IP addresses the service's outbound traffic originates from.\n\nA service uses either a dedicated IP set that applies to it, or the shared Render IPs for its region.\n",
    })
    .input(z.object({ serviceId: z.string() }))
    .output(OutboundIpsSchema),
  postCronJobsCronJobIdRuns: oc
    .route({
      method: 'POST',
      path: '/cron-jobs/{cronJobId}/runs',
      tags: ['Services - Cron Jobs'],
      summary: 'Trigger cron job run',
      description: 'Trigger a run for a cron job and cancel any active runs.',
    })
    .input(z.object({ cronJobId: z.string() }))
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
    .input(z.object({ cronJobId: z.string() })),
  getEventsEventId: oc
    .route({
      method: 'GET',
      path: '/events/{eventId}',
      tags: ['Events'],
      summary: 'Retrieve event',
      description: 'Retrieve the details of a particular event\n',
    })
    .input(
      z.object({
        eventId: z
          .string()
          .regex(/^evt-[0-9a-z]{20}$/)
          .meta({ examples: ['evt-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .output(
      z.object({
        id: Paths1events1EventIdParameters0Schema,
        timestamp: z.iso.datetime({ offset: true }),
        serviceId: z.string(),
        type: z.enum([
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
        ]),
        details: z.xor([
          z.xor([
            z.object({
              buildId: z
                .string()
                .meta({
                  description: 'The build published by the build source that could not be fetched.',
                }),
              message: z.string(),
            }),
            z.object({
              fromBuildSourceId: z
                .string()
                .meta({
                  description:
                    'The previously linked build source. Absent when the service was newly attached.',
                })
                .exactOptional(),
              toBuildSourceId: z
                .string()
                .meta({
                  description:
                    'The newly linked build source. Absent when the service was detached.',
                })
                .exactOptional(),
            }),
            z.object({
              fromConfig:
                Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema.exactOptional(),
              toConfig:
                Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
            }),
            z.object({ fromInstances: z.int(), toInstances: z.int() }),
            z.object({
              fromInstances: z.int(),
              toInstances: z.int(),
              currentCPU: z.int().exactOptional(),
              targetCPU: z.int().exactOptional(),
              currentMemory: z.int().exactOptional(),
              targetMemory: z.int().exactOptional(),
            }),
            z.object({ deletedBranch: z.string(), newBranch: z.string() }),
            z.object({
              buildId: z.string(),
              buildStatus: z.enum(['succeeded', 'failed', 'canceled']),
              reason: z.object({
                buildFailed: z
                  .lazy(
                    () =>
                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                  )
                  .exactOptional(),
                newBuild: z.object({ id: z.string() }).exactOptional(),
                newDeploy: z
                  .lazy(
                    () =>
                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                  )
                  .exactOptional(),
                failure: z
                  .lazy(
                    () =>
                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                  )
                  .exactOptional(),
              }),
              status: z.int().meta({ deprecated: true }),
            }),
            z.object({
              buildId: z.string(),
              trigger: z.object({
                firstBuild: z
                  .boolean()
                  .meta({ description: 'Deploy was triggered by service creation' }),
                envUpdated: z
                  .boolean()
                  .meta({ description: 'Deploy was triggered by an environment update' }),
                manual: z
                  .boolean()
                  .meta({ description: 'Deploy was triggered manually from the dashboard' }),
                user: z
                  .lazy(
                    () =>
                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                  )
                  .exactOptional(),
                updatedProperty: z
                  .string()
                  .meta({ description: 'Updated property that triggered the deploy' })
                  .exactOptional(),
                newCommit: z
                  .string()
                  .meta({ description: 'Commit that triggered the deploy' })
                  .exactOptional(),
                deployedByRender: z
                  .boolean()
                  .meta({ description: 'Deploy was triggered by Render' }),
                clearCache: z
                  .boolean()
                  .meta({ description: 'Whether the cache was cleared for the deploy' }),
                rollback: z
                  .boolean()
                  .meta({ description: 'Whether the deploy was triggered by a rollback' }),
                rollbackTargetDeployId: z
                  .string()
                  .meta({ description: 'Deploy ID that was rolled back to' })
                  .exactOptional(),
              }),
            }),
            z.object({
              id: z.string().meta({ description: 'the commit id' }),
              url: z.string().meta({ description: 'the commit url' }),
            }),
            z.object({
              cronJobRunId: z.string(),
              status: z.enum(['canceled', 'pending', 'successful', 'unsuccessful']),
              reason: z
                .object({
                  evicted: z.boolean(),
                  evictionReason: z
                    .string()
                    .meta({ description: 'Details about why the application was evicted.' })
                    .exactOptional(),
                  nonZeroExit: z
                    .int()
                    .meta({
                      description:
                        'If present, the application exited with the specified non-zero status.',
                    })
                    .exactOptional(),
                  earlyExit: z
                    .boolean()
                    .meta({
                      description:
                        'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                    })
                    .exactOptional(),
                  oomKilled: z.object({ memoryLimit: z.string() }).exactOptional(),
                  timedOutSeconds: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .exactOptional(),
                  unhealthy: z.string().exactOptional(),
                  timedOutReason: z.string().exactOptional(),
                })
                .exactOptional(),
              user: z
                .object({ id: z.string(), email: z.string() })
                .meta({ description: 'User who triggered the action' })
                .exactOptional(),
            }),
            z.object({ cronJobRunId: z.string() }),
            z.object({
              deployId: z.string(),
              reason: z.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
              ),
              deployStatus: z.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
              ),
              status: z.int().meta({ deprecated: true }),
              buildId: z
                .string()
                .meta({
                  description:
                    "Set when the deploy shipped a build published by the service's linked build source.",
                })
                .exactOptional(),
            }),
            z.object({
              deployId: z.string(),
              trigger: z.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
              ),
              buildId: z
                .string()
                .meta({
                  description:
                    "Set when the deploy ships a build published by the service's linked build source.",
                })
                .exactOptional(),
            }),
            z.object({ diskId: Paths1disks1DiskIdParameters0Schema, sizeGB: z.int() }),
            z.object({
              diskId: Paths1disks1DiskIdParameters0Schema,
              fromSizeGB: z.int(),
              toSizeGB: z.int(),
            }),
            z.object({ diskId: Paths1disks1DiskIdParameters0Schema }),
            z.object({
              diskId: Paths1disks1DiskIdParameters0Schema,
              instanceId: z
                .string()
                .meta({
                  description:
                    'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
                })
                .exactOptional(),
              snapshotCreatedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the restored snapshot was taken' })
                .exactOptional(),
              triggeredByUser: z.string().nullable(),
            }),
            z.object({
              diskId: Paths1disks1DiskIdParameters0Schema,
              diskName: z.string(),
              mountPath: z.string(),
              usagePercent: z.number(),
              thresholdPercent: z.number(),
            }),
            z.object({
              diskId: Paths1disks1DiskIdParameters0Schema,
              diskName: z.string(),
              mountPath: z.string(),
              usagePercent: z.number(),
              thresholdPercent: z.number(),
            }),
            z.object({ message: z.string(), imageURL: z.string() }),
            z.object({ deployId: z.string() }),
            z.object({ deployId: z.string() }),
            z.object({ fromInstances: z.int(), toInstances: z.int() }),
            z.object({
              jobId: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
              status: z.lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems),
              reason: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                )
                .exactOptional(),
            }),
            z.object({ enabled: z.boolean() }),
            z.object({ fromURI: z.string(), toURI: z.string() }),
            z.object({}),
            z.object({
              trigger: z.object({
                user: z
                  .lazy(
                    () =>
                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                  )
                  .exactOptional(),
                manual: z.boolean().meta({ description: 'Maintenance was triggered manually' }),
                startedByRender: z
                  .boolean()
                  .meta({ description: 'Maintenance was triggered by Render' }),
              }),
            }),
            z.object({
              buildId: z.string(),
              trigger: z.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
              ),
            }),
            z.object({ from: z.string(), to: z.string() }),
            z.object({
              deployCommandExecutionId: z.string(),
              deployId: z.string(),
              preDeployStatus: z.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
              ),
              reason: z.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
              ),
              status: z.int().meta({ deprecated: true }),
            }),
            z.object({ deployCommandExecutionId: z.string(), deployId: z.string() }),
            z.object({}),
            z.object({
              instanceID: z
                .string()
                .regex(/^srv-[0-9a-z]{20}-[0-9a-z]{5}$/)
                .meta({ examples: ['srv-d0cjkelq67qs70c2pugg-sbpkm'] })
                .exactOptional(),
              reason: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                )
                .exactOptional(),
            }),
            z.object({}),
            z.object({ triggeredByUser: z.string().nullable() }),
            z.object({}),
            z.object({}),
            z.object({
              actor: z.string(),
              suspendedByUser: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                )
                .exactOptional(),
            }),
            z.object({
              actor: z.string(),
              resumedByUser: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                )
                .exactOptional(),
            }),
            z.object({}),
            z.object({ trigger: z.string() }),
            z.object({
              trigger: z.object({
                manual: z
                  .boolean()
                  .meta({
                    description: 'Edge Cache change was triggered manually from the dashboard',
                  }),
                user: z
                  .lazy(
                    () =>
                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                  )
                  .exactOptional(),
                system: z
                  .boolean()
                  .meta({ description: 'Edge Cache Change was triggered by Render' }),
              }),
            }),
            z.object({
              trigger: z.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
              ),
            }),
            z.object({
              trigger: z.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
              ),
            }),
            z.object({
              reason: z
                .string()
                .meta({
                  description:
                    'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
                }),
              fromTrigger: z
                .unknown()
                .meta({
                  description: 'The auto-deploy trigger value immediately before it was disabled',
                })
                .exactOptional(),
            }),
            z.object({
              newTrigger: z
                .unknown()
                .meta({ description: 'The auto-deploy trigger value after it was re-enabled' })
                .exactOptional(),
            }),
          ]),
          z.xor([
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({ leaderId: z.string().exactOptional() }),
            z.object({
              user: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                )
                .exactOptional(),
              from: z.string(),
              to: z.string(),
            }),
            z.object({
              user: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                )
                .exactOptional(),
              enabled: z.boolean(),
            }),
            z.object({
              user: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                )
                .exactOptional(),
            }),
            z.object({
              user: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                )
                .exactOptional(),
              fromDiskSize: z.int(),
              toDiskSize: z.int(),
            }),
            z.object({ fromStatus: z.string(), toStatus: z.string() }),
            z.object({ fromReplicas: z.int(), toReplicas: z.int() }),
            z.object({
              user: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                )
                .exactOptional(),
            }),
            z.object({}),
            z.object({ fromVersion: z.string(), toVersion: z.string() }),
            z.object({
              user: z
                .lazy(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                )
                .exactOptional(),
              fromVersion: z.string(),
              toVersion: z.string(),
            }),
            z.object({ fromVersion: z.string(), toVersion: z.string() }),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
          ]),
          z.xor([
            z.object({}),
            z.object({ reason: z.string(), message: z.string() }),
            z.object({}),
          ]),
        ]),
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
      z.object({
        ownerId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        direction: z.enum(['forward', 'backward']).default('backward').exactOptional(),
        resource: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z.string().exactOptional(),
        environment: z.string().exactOptional(),
        region: z.string().exactOptional(),
        instance: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        host: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statusCode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        method: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        task: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        taskRun: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sandbox: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        build: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        level: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        text: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          hasMore: z.boolean().meta({ description: 'True if there are more logs to fetch' }),
          nextStartTime: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The start time to use in the next query to fetch the next set of logs',
              examples: ['2021-07-15T07:20:05.777035-07:00'],
            }),
          nextEndTime: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The end time to use in the next query to fetch the next set of logs',
              examples: ['2021-07-15T07:20:05.777035-07:00'],
            }),
          logs: z.array(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema),
        })
        .meta({ description: 'A run of a cron job' }),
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
      z.object({
        ownerId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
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
      z.object({
        ownerId: z.string(),
        label: z.enum(['instance', 'host', 'statusCode', 'method', 'level', 'type']),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  getLogsStreamsOwnerOwnerId: oc
    .route({
      method: 'GET',
      path: '/logs/streams/owner/{ownerId}',
      tags: ['Logs'],
      summary: 'Retrieve log stream',
      description: 'Returns log stream information for the specified workspace.',
      successDescription: 'Owner log stream setting',
    })
    .input(z.object({ ownerId: z.string() }))
    .output(
      z
        .object({
          ownerId: z.string().meta({ description: 'The ID of the owner.' }).exactOptional(),
          endpoint: z
            .string()
            .meta({ description: 'The endpoint to stream logs to.' })
            .exactOptional(),
          preview: z
            .lazy(
              () =>
                Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
            )
            .exactOptional(),
        })
        .meta({ description: 'Owner log stream settings' }),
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
      z.object({
        ownerId: z.string(),
        endpoint: z
          .string()
          .meta({ description: 'The endpoint to stream logs to.' })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'The optional token to authenticate the log stream.' })
          .exactOptional(),
        preview: z
          .enum(['send', 'drop'])
          .meta({ description: 'Whether to send logs or drop them.' }),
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
    .input(z.object({ ownerId: z.string() })),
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
      z.object({
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        logStreamId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        resourceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        setting: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['send', 'drop']).meta({ description: 'Whether to send logs or drop them.' }),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(
      z.array(Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema),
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
    .input(z.object({ resourceId: z.string() }))
    .output(
      z
        .object({
          resourceId: z.string().meta({ description: 'The ID of the resource.' }).exactOptional(),
          endpoint: z
            .string()
            .meta({
              description:
                'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
            })
            .exactOptional(),
          setting: z
            .lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems)
            .exactOptional(),
        })
        .meta({ description: 'Resource log stream overrides' }),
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
      z.object({
        resourceId: z.string(),
        endpoint: z
          .lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
          )
          .exactOptional(),
        token: z
          .lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
          )
          .exactOptional(),
        setting: z.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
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
    .input(z.object({ resourceId: z.string() })),
  getMetricsStreamOwnerId: oc
    .route({
      method: 'GET',
      path: '/metrics-stream/{ownerId}',
      tags: ['Metrics'],
      summary: 'Retrieve metrics stream',
      description: 'Returns metrics stream information for the specified workspace.',
      successDescription: 'The metrics stream integration for the owner',
    })
    .input(z.object({ ownerId: z.string() }))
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
      z.object({
        ownerId: z.string(),
        provider: z
          .enum([
            'BETTER_STACK',
            'GRAFANA',
            'DATADOG',
            'NEW_RELIC',
            'HONEYCOMB',
            'SIGNOZ',
            'GROUNDCOVER',
            'LOGFIRE',
            'CUSTOM',
          ])
          .meta({ description: 'Provider to send metrics to' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The endpoint URL to stream metrics to' })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'Authentication token for the metrics stream' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ownerId: z.string().meta({ description: 'The ID of the owner' }),
        provider: z.lazy(
          () =>
            Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
        ),
        url: z.string().meta({ description: 'The endpoint URL to stream metrics to' }),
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
    .input(z.object({ ownerId: z.string() })),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resolutionSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(30),
          )
          .default(60)
          .meta({ examples: [60] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['srv-xxxxx,dpg-xxxxx,red-xxxxx'] })
          .exactOptional(),
        service: z
          .string()
          .meta({ examples: ['srv-xxxxx'] })
          .exactOptional(),
        project: z
          .string()
          .meta({ examples: ['prj-xxxxx'] })
          .exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['evm-xxxxx'] })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['srv-xxxxx-yyyy'] })
          .exactOptional(),
        aggregationMethod: z.enum(['AVG', 'MAX', 'MIN']).exactOptional(),
        region: z
          .string()
          .meta({ examples: ['oregon'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z
            .object({
              labels: z
                .array(
                  z
                    .object({
                      field: z.string().meta({ examples: ['service'] }),
                      value: z.string().meta({ examples: ['srv-xxxxx'] }),
                    })
                    .meta({ description: 'A time series datapoint label' }),
                )
                .meta({ description: 'List of labels describing the time series' }),
              values: z
                .array(
                  z
                    .object({
                      timestamp: z.iso
                        .datetime({ offset: true })
                        .meta({ examples: ['2021-06-17T08:15:30Z'] }),
                      value: z.number().meta({ examples: [1] }),
                    })
                    .meta({ description: 'A time series datapoint value' }),
                )
                .meta({ description: 'The values of the time series' }),
              unit: z.string().meta({ examples: ['GB'] }),
            })
            .meta({ description: 'A time series data point' }),
        )
        .meta({ description: 'A collection of time series' }),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        aggregateBy: z.enum(['statusCode', 'host']).exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        host: z
          .string()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        path: z
          .string()
          .meta({ examples: ['/graphql'] })
          .exactOptional(),
        quantile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [0.99] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['srv-xxxxx'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              labels: z
                .object({
                  resource: z
                    .string()
                    .meta({ examples: ['srv-abc123'] })
                    .exactOptional(),
                  trafficSource: z
                    .enum(['total', 'http', 'websocket', 'nat', 'privatelink'])
                    .meta({ examples: ['http'] })
                    .exactOptional(),
                })
                .exactOptional(),
              values: z
                .array(
                  z.object({
                    timestamp: z
                      .int()
                      .meta({ examples: [1709856000] })
                      .exactOptional(),
                    value: z
                      .number()
                      .meta({ examples: [100] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['dpg-xxxxx,red-xxxxx'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['dpg-xxxxx'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            filter: z.literal('instance').exactOptional(),
            values: z.array(z.string().meta({ examples: ['srv-xxxxx-yyyy'] })).exactOptional(),
          }),
        )
        .meta({ description: 'A collection of filter values for application metrics' }),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        statusCode: z
          .string()
          .meta({ examples: ['200'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            filter: z.enum(['host', 'statusCode']).exactOptional(),
            values: z.array(z.string().meta({ examples: ['api.example.com'] })).exactOptional(),
          }),
        )
        .meta({ description: 'A collection of filter values for HTTP metrics' }),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(z.string().meta({ examples: ['/user/*'] }))
        .meta({ description: 'A collection of suggested paths to filter by' }),
    ),
  getMetricsTaskRunsQueued: oc
    .route({
      method: 'GET',
      path: '/metrics/task-runs-queued',
      tags: ['Metrics'],
      summary: 'Get task runs queued count',
      description: 'Get the total number of task runs queued for one or more tasks.\n',
    })
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['tsk-xxxxx'] })
          .exactOptional(),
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
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        state: z.enum(['succeeded', 'failed']).exactOptional(),
        aggregateBy: z.literal('state').exactOptional(),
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(KeyValueWithCursorSchema)),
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
    .input(z.object({ redisId: z.string() }))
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
    .input(z.object({ redisId: z.string() })),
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
      z.object({
        redisId: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the Key Value instance' })
          .exactOptional(),
        plan: KeyValuePlanSchema.exactOptional(),
        maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
        persistenceMode: PersistenceModeSchema.exactOptional(),
        ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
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
    .input(z.object({ redisId: z.string() }))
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
    .input(z.object({ redisId: z.string() })),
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
    .input(z.object({ redisId: z.string() })),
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(RedisWithCursorSchema)),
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
    .input(z.object({ redisId: z.string() }))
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
    .input(z.object({ redisId: z.string() })),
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
      z.object({
        redisId: z.string(),
        name: z.string().meta({ description: 'The name of the Redis instance' }).exactOptional(),
        plan: RedisPlanSchema.exactOptional(),
        maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
        persistenceMode: PersistenceModeSchema.exactOptional(),
        ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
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
    .input(z.object({ redisId: z.string() }))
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
    .input(z.object({ redisId: z.string() })),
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
    .input(z.object({ redisId: z.string() })),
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
          )
          .exactOptional(),
        suspended: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['suspended', 'not_suspended'])),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        includeReplicas: z.stringbool().default(true).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(PostgresWithCursorSchema)),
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
    .input(z.object({ postgresId: z.string() }))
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
    .input(z.object({ postgresId: z.string() })),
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
      z.object({
        postgresId: z.string(),
        name: z.string().exactOptional(),
        plan: PostgresPOSTInputPropertiesPlanSchema.exactOptional(),
        diskSizeGB: z
          .int()
          .meta({
            description: 'The number of gigabytes of disk space to allocate for the database',
          })
          .exactOptional(),
        enableDiskAutoscaling: z.boolean().exactOptional(),
        connectionPool: z
          .string()
          .default('none')
          .meta({
            description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
          })
          .exactOptional(),
        enableHighAvailability: z.boolean().exactOptional(),
        datadogAPIKey: z
          .string()
          .meta({
            description:
              'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
          })
          .exactOptional(),
        datadogSite: z
          .string()
          .meta({
            description:
              "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
            examples: ['US1'],
          })
          .exactOptional(),
        ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
        readReplicas: ReadReplicasInputSchema.exactOptional(),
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
    .input(z.object({ postgresId: z.string() }))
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
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        recoveryStatus: z
          .enum(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE'])
          .meta({ description: 'Availability of point-in-time recovery.' }),
        startsAt: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        postgresId: z.string(),
        restoreName: z.string().meta({ description: 'Name of the new database.' }).exactOptional(),
        restoreTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The point in time to restore the database to. See `/recovery-info` for restore availability',
          })
          .exactOptional(),
        datadogApiKey: z
          .string()
          .meta({
            description:
              'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
          })
          .exactOptional(),
        datadogSite: z
          .string()
          .meta({
            description:
              'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
          })
          .exactOptional(),
        plan: z
          .string()
          .meta({
            description:
              'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
          })
          .exactOptional(),
        environmentId: z
          .string()
          .meta({
            description:
              'The environment to create the new database in. Defaults to the environment of the original database.',
          })
          .exactOptional(),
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
    .input(z.object({ postgresId: z.string() })),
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
    .input(z.object({ postgresId: z.string() })),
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
    .input(z.object({ postgresId: z.string() })),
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
    .input(z.object({ postgresId: z.string() })),
  getPostgresPostgresIdExport: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/export',
      tags: ['Postgres'],
      summary: 'List Postgres exports',
      description:
        'List [exports](https://render.com/docs/postgresql-backups#logical-backups) for a Postgres instance by ID. Returns a URL to download the export.\n',
    })
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.array(
        z.object({
          id: z.string(),
          createdAt: z.iso.datetime({ offset: true }),
          url: z
            .string()
            .meta({ description: 'URL to download the Postgres export' })
            .exactOptional(),
        }),
      ),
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
    .input(z.object({ postgresId: z.string() })),
  getPostgresPostgresIdCredentials: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/credentials',
      tags: ['Postgres'],
      summary: 'List PostgreSQL Users',
      description: 'List PostgreSQL users for the Render Postgres instance with the provided ID.\n',
    })
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.array(
        z.object({
          username: z.string().exactOptional(),
          default: z.boolean().exactOptional(),
          createdAt: z.string().exactOptional(),
          openConnections: z.int().exactOptional(),
        }),
      ),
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
      z.object({
        postgresId: z.string(),
        username: z.string().meta({ description: 'Name of the new user.' }),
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
    .input(z.object({ postgresId: z.string(), username: z.string() })),
  getPostgresPostgresIdQueryProcesses: oc
    .route({
      method: 'GET',
      path: '/postgres/{postgresId}/query/processes',
      tags: ['Postgres'],
      summary: 'List live queries',
      description:
        'List currently running queries (from `pg_stat_activity`) on a Postgres instance by ID.\n',
    })
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        processes: z.array(
          z
            .object({
              pid: z.int().exactOptional(),
              databaseName: z.string().exactOptional(),
              username: z.string().exactOptional(),
              applicationName: z.string().exactOptional(),
              clientAddr: z.string().exactOptional(),
              backendStart: z.iso.datetime({ offset: true }).exactOptional(),
              queryStart: z.iso.datetime({ offset: true }).exactOptional(),
              state: z.string().exactOptional(),
              waitEvent: z.string().exactOptional(),
              waitEventType: z.string().exactOptional(),
              query: z.string().exactOptional(),
              duration: z
                .number()
                .meta({ description: 'Duration of the query, in seconds.' })
                .exactOptional(),
              isLeader: z
                .boolean()
                .meta({
                  description:
                    'Whether this process is running against the primary instance of a highly available database.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A single live process from pg_stat_activity.' }),
        ),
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
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        topQueries: z.array(
          z
            .object({
              queryId: z.string().exactOptional(),
              query: z.string().exactOptional(),
              calls: z.int().exactOptional(),
              totalTimeMs: z.number().exactOptional(),
              minTimeMs: z.number().exactOptional(),
              maxTimeMs: z.number().exactOptional(),
              meanTimeMs: z.number().exactOptional(),
              stddevTimeMs: z.number().exactOptional(),
              rows: z.int().exactOptional(),
              sharedBlocksHit: z.int().exactOptional(),
              sharedBlocksRead: z.int().exactOptional(),
              sharedBlocksDirtied: z.int().exactOptional(),
              sharedBlocksWritten: z.int().exactOptional(),
              localBlocksHit: z.int().exactOptional(),
              localBlocksRead: z.int().exactOptional(),
              localBlocksDirtied: z.int().exactOptional(),
              localBlocksWritten: z.int().exactOptional(),
              tempBlocksRead: z.int().exactOptional(),
              tempBlocksWritten: z.int().exactOptional(),
            })
            .meta({ description: 'A single query from pg_stat_statements.' }),
        ),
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
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        sizes: z.array(
          z
            .object({
              Database: z.string().exactOptional(),
              Schema: z.string().exactOptional(),
              Table: z.string().exactOptional(),
              Index: z.string().exactOptional(),
              Bytes: z.int().exactOptional(),
            })
            .meta({ description: 'The size of an index, table, or database.' }),
        ),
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
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        tableScans: z.array(
          z
            .object({
              Database: z.string().exactOptional(),
              Schema: z.string().exactOptional(),
              Table: z.string().exactOptional(),
              Scans: z.int().exactOptional(),
            })
            .meta({ description: 'The number of sequential scans performed against a table.' }),
        ),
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(ProjectWithCursorSchema)),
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
    .input(z.object({ projectId: z.string() }))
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
    .input(z.object({ projectId: z.string() })),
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
    .input(z.object({ projectId: z.string(), name: z.string().exactOptional() }))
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        projectId: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(EnvironmentWithCursorSchema)),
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
    .input(z.object({ environmentId: z.string() }))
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
    .input(z.object({ environmentId: z.string() })),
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
      z.object({
        environmentId: z.string(),
        name: z.string().exactOptional(),
        networkIsolationEnabled: NetworkIsolationEnabledSchema.exactOptional(),
        protectedStatus: ProtectedStatusSchema.exactOptional(),
        ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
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
      z.object({
        environmentId: z.string(),
        resourceIds: z.array(
          z
            .string()
            .meta({
              description:
                'The ID of an env group, a service, a Postgres database, or a Redis instance',
            }),
        ),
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
      z.object({
        environmentId: z.string(),
        resourceIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .meta({
                description:
                  'The ID of an env group, a service, a Postgres database, or a Redis instance',
              }),
          ),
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(EnvGroupMetaSchema)),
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
    .input(z.object({ envGroupId: z.string() }))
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
    .input(z.object({ envGroupId: z.string() })),
  patchEnvGroupsEnvGroupId: oc
    .route({
      method: 'PATCH',
      path: '/env-groups/{envGroupId}',
      tags: ['Environment Groups'],
      summary: 'Update environment group',
      description: 'Update the attributes of an environment group.',
      successDescription: 'Updated',
    })
    .input(z.object({ envGroupId: z.string(), name: z.string() }))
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
    .input(z.object({ envGroupId: z.string(), serviceId: z.string() }))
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
    .input(z.object({ envGroupId: z.string(), serviceId: z.string() })),
  getEnvGroupsEnvGroupIdEnvVarsEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/env-groups/{envGroupId}/env-vars/{envVarKey}',
      tags: ['Environment Groups'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable in a particular environment group.\n',
    })
    .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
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
    .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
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
    .input(z.object({ envGroupId: z.string(), envVarKey: z.string() })),
  getEnvGroupsEnvGroupIdSecretFilesEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/env-groups/{envGroupId}/secret-files/{envVarKey}',
      tags: ['Environment Groups'],
      summary: 'Retrieve secret file',
      description: 'Retrieve a particular secret file in a particular environment group.\n',
    })
    .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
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
      z.object({
        envGroupId: z.string(),
        envVarKey: z.string(),
        content: z.string().exactOptional(),
      }),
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
    .input(z.object({ envGroupId: z.string(), envVarKey: z.string() })),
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
      z.object({
        resourceId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description:
                      'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
                  }),
              ),
            ),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'scheduled',
                'in_progress',
                'user_fix_required',
                'cancelled',
                'succeeded',
                'failed',
              ]),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.array(Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema),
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
    .input(
      z.object({
        maintenanceRunID: z
          .string()
          .regex(/^mrn-[0-9a-z]{20}$/)
          .meta({ examples: ['mrn-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .output(
      z.object({
        id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
        type: z.string(),
        scheduledAt: z.iso.datetime({ offset: true }),
        pendingMaintenanceBy: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If present, the maintenance run cannot be scheduled for later than this date-time.',
          })
          .exactOptional(),
        state: z.lazy(() => Paths1maintenanceGetParameters2SchemaItems),
        resourceId: z.lazy(() => Paths1maintenanceGetParameters0SchemaItems),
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
      z.object({
        scheduledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
          })
          .exactOptional(),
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        projectId: z.string().exactOptional(),
        includePreviews: z.stringbool().default(true).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
          cursor: z.string(),
        }),
      ),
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
      z.object({
        ownerId: z.string(),
        name: z.string(),
        projectId: z.string().exactOptional(),
        git: z
          .object({
            branch: z.string().exactOptional(),
            buildCommand: z.string().exactOptional(),
            buildFilter: z
              .lazy(
                () =>
                  Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
              )
              .exactOptional(),
            dockerContext: z
              .string()
              .meta({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
              })
              .exactOptional(),
            dockerfilePath: z.string().exactOptional(),
            runtime: z
              .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
              .meta({
                description:
                  'Build runtime for the build source. Static sites are not supported for build sources.\n',
              }),
            registryCredentialId: z.string().exactOptional(),
            region: z
              .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .default('oregon')
              .meta({ description: 'Defaults to "oregon"' })
              .exactOptional(),
            repoUrl: z.string().exactOptional(),
            rootDir: z.string().exactOptional(),
          })
          .exactOptional(),
        image: z
          .object({
            ownerId: z.string(),
            registryCredentialId: z.string().exactOptional(),
            imageUrl: z.string(),
          })
          .exactOptional(),
        serviceIds: z.array(z.string()).exactOptional(),
        envVars:
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
        secretFiles: z
          .array(
            z.lazy(
              () =>
                Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
            ),
          )
          .meta({
            description:
              "Secret files for the build source's build. Only valid for `git` sources.\n",
          })
          .exactOptional(),
        envGroupIds: z
          .array(z.string())
          .meta({
            description:
              'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: Paths1buildSources1BuildSourceIdParameters0Schema,
        name: z.string(),
        ownerId: z
          .string()
          .meta({ description: 'ID of the workspace this build source belongs to.' }),
        projectId: z
          .string()
          .meta({ description: 'ID of the project this build source is scoped to, if any.' })
          .exactOptional(),
        git: z
          .lazy(() => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit)
          .meta({
            description:
              'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
          })
          .exactOptional(),
        image: z
          .lazy(() => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage)
          .meta({
            description:
              'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
          })
          .exactOptional(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        serviceLinks: z
          .array(z.object({ id: z.string(), name: z.string() }))
          .meta({ description: 'Services currently linked to this build source.' }),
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
    .input(z.object({ buildSourceId: z.string() }))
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
    .input(z.object({ buildSourceId: z.string() })),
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
      z.object({
        buildSourceId: z.string(),
        name: z.string().exactOptional(),
        git: z
          .object({
            branch: z.string().exactOptional(),
            buildCommand: z.string().exactOptional(),
            buildFilter: z
              .object({ paths: z.array(z.string()), ignoredPaths: z.array(z.string()) })
              .meta({
                description:
                  'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
              })
              .exactOptional(),
            dockerContext: z
              .string()
              .meta({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
              })
              .exactOptional(),
            dockerfilePath: z.string().exactOptional(),
            runtime: z
              .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
              .meta({
                description:
                  'Build runtime for the build source. Static sites are not supported for build sources.\n',
              })
              .exactOptional(),
            registryCredentialId: z
              .string()
              .meta({
                description:
                  'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
              })
              .exactOptional(),
            region: z
              .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .meta({
                description:
                  'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
              })
              .exactOptional(),
            repoUrl: z.string().exactOptional(),
            rootDir: z.string().exactOptional(),
          })
          .exactOptional(),
        image: z
          .object({
            imageUrl: z.string().exactOptional(),
            registryCredentialId: z
              .string()
              .meta({
                description:
                  'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
          })
          .exactOptional(),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          build:
            Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
          cursor: z.string(),
        }),
      ),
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
      z.object({
        clearCache: z
          .enum(['clear', 'do_not_clear'])
          .default('do_not_clear')
          .meta({
            description:
              "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
          })
          .exactOptional(),
        deploy: z
          .object({
            serviceScope: z
              .enum(['autodeploy_only', 'none', 'custom'])
              .meta({
                description:
                  'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
              }),
            serviceIds: z
              .array(z.string())
              .meta({
                description:
                  'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
        z.object({
          deploys: z
            .array(z.object({ serviceId: z.string(), deployId: z.string() }))
            .meta({ description: 'The deploys that the build started, one for each service.' }),
          skippedServices: z
            .array(
              z.object({
                serviceId: z.string(),
                reason: z
                  .enum(['suspended', 'deploys_shut_off'])
                  .meta({
                    description:
                      "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
                  }),
              }),
            )
            .meta({
              description:
                'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
            }),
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
    .input(z.object({ buildId: z.string() }))
    .output(
      z.object({
        id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
        buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
        buildRun: z
          .object({
            id: z.string(),
            status: z
              .enum(['created', 'inProgress', 'succeeded', 'failed', 'canceled', 'unknown'])
              .exactOptional(),
            buildStartedAt: z.iso.datetime({ offset: true }).exactOptional(),
            buildFinishedAt: z.iso.datetime({ offset: true }).exactOptional(),
            runtime: z
              .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
              .exactOptional(),
            commitId: z.string().exactOptional(),
            commitUrl: z.string().exactOptional(),
          })
          .meta({
            description:
              'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
          })
          .exactOptional(),
        image: z
          .object({
            imageVersionId: z.string().exactOptional(),
            SHA: z.string().exactOptional(),
            ref: z.string().exactOptional(),
            imageUrl: z.string().exactOptional(),
            registryCredentialId: z.string().exactOptional(),
          })
          .meta({
            description:
              'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
          })
          .exactOptional(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        assetsDeletedAt: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(EnvVarWithCursorSchema)),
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
    .output(z.array(EnvVarWithCursorSchema)),
  getBuildSourcesBuildSourceIdEnvVarsEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}/env-vars/{envVarKey}',
      tags: ['Build Sources'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable for a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
    })
    .input(z.object({ envVarKey: z.string() }))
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
    .input(z.object({ envVarKey: z.string() }))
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
    .input(z.object({ envVarKey: z.string() })),
  getBuildSourcesBuildSourceIdSecretFiles: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}/secret-files',
      tags: ['Build Sources'],
      summary: 'List secret files',
      description: 'List all secret files for the build source with the provided ID.\n',
    })
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(SecretFileWithCursorSchema)),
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
      z.array(
        z.lazy(
          () =>
            Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        ),
      ),
    )
    .output(z.array(SecretFileWithCursorSchema)),
  getBuildSourcesBuildSourceIdSecretFilesEnvVarKey: oc
    .route({
      method: 'GET',
      path: '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
      tags: ['Build Sources'],
      summary: 'Retrieve secret file',
      description:
        'Retrieve a particular secret file for a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
    })
    .input(z.object({ envVarKey: z.string() }))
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
    .input(z.object({ envVarKey: z.string(), content: z.string().exactOptional() }))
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
    .input(z.object({ envVarKey: z.string() })),
  postBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: oc
    .route({
      method: 'POST',
      path: '/build-sources/{buildSourceId}/env-groups/{envGroupId}',
      tags: ['Build Sources'],
      summary: 'Link environment group',
      description:
        'Link a particular environment group to a particular build source.\n\nThe build source will have access to the environment variables and secret files in the group at build time.\n',
    })
    .input(z.object({ envGroupId: z.string() }))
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
    .input(z.object({ envGroupId: z.string() })),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(WebhookWithCursorSchema)),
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
      z.object({
        ownerId: z
          .string()
          .meta({
            description:
              'The ID of the owner (team or personal user) whose resources should be returned',
          }),
        url: z.string(),
        name: z.string(),
        enabled: z.boolean(),
        eventFilter: z
          .array(
            z.lazy(
              () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
            ),
          )
          .meta({
            description:
              'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          }),
      }),
    )
    .output(
      z.object({
        id: Paths1webhooks1WebhookIdParameters0Schema,
        url: z.string(),
        name: z.string(),
        secret: z.string(),
        enabled: z.boolean(),
        eventFilter: z.lazy(
          () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
        ),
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
    .input(
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    )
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
    .input(
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    ),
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
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
        name: z.string().exactOptional(),
        url: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        eventFilter: z
          .lazy(
            () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
          )
          .exactOptional(),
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
      z.object({
        sentBefore: z.iso.datetime({ offset: true }).exactOptional(),
        sentAfter: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(z.array(WebhookEventWithCursorSchema)),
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
      z.object({
        name: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        workflowID: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(WorkflowWithCursorSchema)),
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
      z.object({
        name: z.string(),
        ownerId: z.string(),
        buildConfig: z.object({
          branch: z
            .string()
            .meta({ description: 'The branch to use for the build, if applicable.' })
            .exactOptional(),
          buildCommand: z
            .string()
            .meta({
              description:
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            }),
          repo: z
            .string()
            .regex(/\S/)
            .meta({ description: 'The repository URL to use for the build. Cannot be blank.' }),
          rootDir: z
            .string()
            .meta({
              description:
                'The root directory of the repository to use for the build, if applicable.',
            })
            .exactOptional(),
          runtime: z.lazy(
            () =>
              Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
          ),
        }),
        runCommand: z
          .string()
          .regex(/\S/)
          .meta({ description: 'The command to run the workflow. Cannot be blank.' }),
        region: z
          .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
          .default('oregon')
          .meta({ description: 'Defaults to "oregon"' }),
        autoDeployTrigger: z
          .enum(['commit', 'off', 'checksPass'])
          .default('commit')
          .meta({
            description:
              'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
          })
          .exactOptional(),
        envVars:
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string(),
        name: z.string(),
        ownerId: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        buildConfig: z.lazy(
          () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
        ),
        runCommand: z.string().meta({ description: 'Command to run the workflow.' }),
        region: z.lazy(
          () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
        ),
        environmentId: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        autoDeployTrigger: z
          .lazy(
            () =>
              Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
          )
          .exactOptional(),
        defaultVersionId: z
          .string()
          .meta({
            description:
              'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
          })
          .exactOptional(),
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
    .input(z.object({ workflowId: z.string() }))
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
    .input(z.object({ workflowId: z.string() })),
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
      z.object({
        workflowId: z.string(),
        name: z.string().exactOptional(),
        buildConfig: z
          .object({
            branch: z
              .string()
              .meta({ description: 'The branch to use for the build, if applicable.' })
              .exactOptional(),
            buildCommand: z
              .string()
              .meta({
                description:
                  'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
              })
              .exactOptional(),
            repo: z
              .string()
              .regex(/\S/)
              .meta({ description: 'The repository URL to use for the build. Cannot be blank.' })
              .exactOptional(),
            rootDir: z
              .string()
              .meta({
                description:
                  'The root directory of the repository to use for the build, if applicable.',
              })
              .exactOptional(),
            runtime: z
              .enum(['elixir', 'go', 'node', 'python', 'ruby'])
              .meta({
                description: 'The runtime environment for the workflow (e.g., node, python, etc.).',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
          })
          .exactOptional(),
        runCommand: z
          .string()
          .regex(/\S/)
          .meta({ description: 'The command to run the workflow. Cannot be blank.' })
          .exactOptional(),
        autoDeployTrigger: z
          .lazy(
            () =>
              Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
          )
          .exactOptional(),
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
      z.object({
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        workflowID: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        workflowVersionId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(WorkflowVersionWithCursorSchema)),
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
    .input(z.object({ workflowId: z.string(), commit: z.string().exactOptional() })),
  getWorkflowversionsWorkflowVersionId: oc
    .route({
      method: 'GET',
      path: '/workflowversions/{workflowVersionId}',
      tags: ['Workflows'],
      summary: 'Retrieve workflow version',
      description: 'Retrieve the specific workflow service version with the provided ID.',
      successDescription: 'Workflow version details',
    })
    .input(z.object({ workflowVersionId: z.string() }))
    .output(
      z.object({
        id: z.string(),
        workflowId: z.string(),
        name: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        status: z.enum([
          'created',
          'building',
          'registering',
          'build_failed',
          'registration_failed',
          'ready',
        ]),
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
      z.object({
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        taskSlug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowVersionId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(TaskWithCursorSchema)),
  getTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}',
      tags: ['Workflow Tasks'],
      summary: 'Retrieve task',
      description: 'Retrieve the workflow task with the provided ID.',
      successDescription: 'Task details',
    })
    .input(z.object({ taskId: z.string() }))
    .output(
      z.object({
        id: z.string(),
        name: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        workflowId: z.string().exactOptional(),
        workflowVersionId: z.string().exactOptional(),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        rootTaskRunId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TaskRunWithCursorSchema)),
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
      z.object({
        task: z
          .string()
          .regex(/\S/)
          .meta({
            description:
              'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            examples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'],
          }),
        input: z
          .xor([
            z
              .array(z.any())
              .meta({ description: 'Positional arguments passed to the task function' }),
            z
              .record(z.string(), z.any())
              .meta({
                description: 'Named parameters passed to the task function as keyword arguments',
              }),
          ])
          .meta({
            description:
              'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
          }),
        idempotencyKey: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
            examples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string(),
        taskId: z.string(),
        status: z.lazy(
          () =>
            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        startedAt: z.iso.datetime({ offset: true }).exactOptional(),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
        parentTaskRunId: z.string(),
        parentTaskAttempt: z
          .int()
          .meta({
            description:
              'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
          })
          .exactOptional(),
        rootTaskRunId: z.string(),
        retries: z.int(),
        attempts: z.array(
          z.object({
            taskRunId: z
              .string()
              .meta({ description: 'The ID of the task run this attempt belongs to.' })
              .exactOptional(),
            attempt: z.int().meta({ description: 'The 0-indexed attempt number.' }),
            status: z.lazy(
              () =>
                Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
            ),
            enqueuedAt: z.iso.datetime({ offset: true }).exactOptional(),
            startedAt: z.iso.datetime({ offset: true }),
            completedAt: z.iso.datetime({ offset: true }).exactOptional(),
          }),
        ),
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
      z.object({
        taskRunIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['trn-1234', 'trn-5678']] }),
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
    .input(z.object({ taskRunId: z.string() }))
    .output(
      z.object({
        id: z.string(),
        taskId: z.string(),
        status: z.enum([
          'pending',
          'running',
          'completed',
          'succeeded',
          'failed',
          'canceled',
          'paused',
          'suspended',
          'sleeping',
        ]),
        results: z.array(z.any()),
        error: z
          .string()
          .meta({ description: 'Error message if the task run failed.' })
          .exactOptional(),
        startedAt: z.iso.datetime({ offset: true }).exactOptional(),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
        input: z.lazy(
          () => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
        ),
        parentTaskRunId: z.string(),
        parentTaskAttempt: z
          .int()
          .meta({
            description:
              'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
          })
          .exactOptional(),
        rootTaskRunId: z.string(),
        retries: z.int(),
        attempts: z.array(
          z.object({
            taskRunId: z
              .string()
              .meta({ description: 'The ID of the task run this attempt belongs to.' })
              .exactOptional(),
            attempt: z.int().meta({ description: 'The 0-indexed attempt number.' }),
            status: z.lazy(
              () =>
                Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
            ),
            enqueuedAt: z.iso.datetime({ offset: true }).exactOptional(),
            startedAt: z.iso.datetime({ offset: true }),
            completedAt: z.iso.datetime({ offset: true }).exactOptional(),
            error: z
              .string()
              .meta({ description: 'Error message if the task attempt failed.' })
              .exactOptional(),
            results: z
              .lazy(
                () =>
                  Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
              )
              .exactOptional(),
          }),
        ),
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
    .input(z.object({ taskRunId: z.string() })),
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
      z.object({
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        flowSlug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(FlowWithCursorSchema)),
  getFlowsFlowId: oc
    .route({
      method: 'GET',
      path: '/flows/{flowId}',
      tags: ['Workflow Flows'],
      summary: 'Retrieve flow',
      description: 'Retrieve the workflow flow with the provided ID.',
      successDescription: 'Flow details',
    })
    .input(z.object({ flowId: z.string() }))
    .output(
      z.object({
        id: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
        name: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        workflowId: z.string().exactOptional(),
        workflowVersionId: z.string().exactOptional(),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        flowId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum([
                  'pending',
                  'running',
                  'succeeded',
                  'failed',
                  'canceled',
                  'paused',
                  'suspended',
                  'sleeping',
                ])
                .meta({ description: 'The status of a flow run.' }),
            ),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(FlowRunWithCursorSchema)),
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
      z.object({
        flow: z
          .string()
          .regex(/\S/)
          .meta({
            description:
              'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            examples: ['my-workflow-slug/my-flow'],
          }),
        input: z
          .xor([
            z
              .array(z.any())
              .meta({ description: 'Positional arguments passed to the flow function' }),
            z
              .record(z.string(), z.any())
              .meta({
                description: 'Named parameters passed to the flow function as keyword arguments',
              }),
          ])
          .meta({
            description:
              'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
          }),
        idempotencyKey: z
          .lazy(
            () =>
              Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
        flowId: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
        status: z.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
        startedAt: z.iso.datetime({ offset: true }).exactOptional(),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ flowRunId: z.string() }))
    .output(
      z.object({
        id: z.string().meta({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
        flowId: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
        status: z.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
        startedAt: z.iso.datetime({ offset: true }).exactOptional(),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
        input: z.lazy(
          () => Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
        ),
        results: z.array(z.any()),
        error: z
          .string()
          .meta({ description: 'Error message if the flow run failed.' })
          .exactOptional(),
        errorDetails: z
          .object({
            code: z.enum([
              'flow_determinism_error',
              'flow_step_limit_exceeded',
              'flow_payload_too_large',
              'flow_history_too_large',
            ]),
            message: z.string(),
            seq: z.int().exactOptional(),
            subKey: z.string().exactOptional(),
            flowAttempt: z.int().exactOptional(),
            kind: z.enum(['input_hash', 'type', 'unknown_type']).exactOptional(),
            expected: z.string().exactOptional(),
            actual: z.string().exactOptional(),
            limit: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            value: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          })
          .exactOptional(),
        attempts: z
          .array(
            z.object({
              attempt: z.int().meta({ description: 'The 0-indexed attempt number.' }),
              status: z.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
              startedAt: z.iso.datetime({ offset: true }).exactOptional(),
              completedAt: z.iso.datetime({ offset: true }).exactOptional(),
              error: z
                .string()
                .meta({ description: 'Error message if the attempt failed.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
          }),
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
    .input(z.object({ flowRunId: z.string() })),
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
      z.object({
        channelName: z
          .string()
          .regex(/^[A-Za-z0-9 ._-]+$/)
          .min(1)
          .max(128),
        payload: z
          .any()
          .nullable()
          .meta({
            description:
              'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        flowRunId: z.string().meta({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
        channelName: z.string().meta({ examples: ['approval'] }),
        id: z
          .string()
          .meta({
            description: 'The ID of the delivered signal.',
            examples: ['019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17'],
          }),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        steps: z.array(
          z.object({
            seq: z
              .int()
              .min(0)
              .meta({
                description:
                  "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
              }),
            stepKey: z.string().meta({ description: "The SDK's key for the step." }),
            name: z
              .string()
              .meta({
                description:
                  "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
              })
              .exactOptional(),
            type: z.lazy(
              () =>
                Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
            ),
            status: z.lazy(
              () =>
                Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
            ),
            startedAt: z.iso.datetime({ offset: true }),
            completedAt: z.iso.datetime({ offset: true }).exactOptional(),
            wakeAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'For sleep steps, when the sleep ends.' })
              .exactOptional(),
            childTaskRunId: z
              .string()
              .meta({
                description: 'For detached steps, the ID of the task run the step started.',
                examples: ['trn-d0hp8fs9c44c73a6f1qg'],
              })
              .exactOptional(),
          }),
        ),
        cursor: z
          .string()
          .meta({
            description:
              'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
          })
          .exactOptional(),
        hasMore: z
          .boolean()
          .meta({ description: 'Whether another page of steps follows this one.' }),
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
      z.object({
        stepSeq: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        stepKey: z.string().exactOptional(),
        includeAttempts: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        failedAttempts: z
          .array(
            z.lazy(
              () =>
                Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
            ),
          )
          .exactOptional(),
        seq: z
          .int()
          .min(0)
          .meta({
            description:
              "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
          }),
        stepKey: z.string().meta({ description: "The SDK's key for the step." }),
        name: z
          .string()
          .meta({
            description:
              "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
          })
          .exactOptional(),
        type: z
          .enum(['inline', 'detached', 'sleep'])
          .meta({
            description:
              "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
          }),
        status: z
          .enum(['running', 'succeeded', 'failed'])
          .meta({
            description:
              '`running` until the step records an outcome, then `succeeded` or `failed`.',
          }),
        startedAt: z.iso.datetime({ offset: true }),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
        wakeAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'For sleep steps, when the sleep ends.' })
          .exactOptional(),
        childTaskRunId: z
          .string()
          .meta({
            description: 'For detached steps, the ID of the task run the step started.',
            examples: ['trn-d0hp8fs9c44c73a6f1qg'],
          })
          .exactOptional(),
        input: z
          .any()
          .meta({
            description: "The step's input. For detached steps, the input of the child task run.",
          })
          .exactOptional(),
        result: z
          .any()
          .nullable()
          .meta({
            description:
              "The step's result. Present only when the step succeeded; null when the step returned no value.",
          })
          .exactOptional(),
        error: z
          .string()
          .meta({ description: 'Error message if the step failed.' })
          .exactOptional(),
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
    .input(z.object({ attempt: z.coerce.bigint().pipe(z.int64().min(0n).max(4294967295n)) }))
    .output(
      z.intersection(
        z.object({
          attempt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n).max(4294967295n)),
          flowAttempt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n).max(4294967295n)),
          startedAt: z.iso.datetime({ offset: true }),
          completedAt: z.iso.datetime({ offset: true }),
          retryAt: z.iso.datetime({ offset: true }).exactOptional(),
        }),
        z.object({ error: z.string() }),
      ),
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
      z.object({
        ownerId: z.string(),
        sandboxGroupId: z
          .string()
          .regex(/^sbg-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox group.',
            examples: ['sbg-cph1rs3idesc73a2b2mg'],
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum([
                    'creating',
                    'running',
                    'suspending',
                    'suspended',
                    'resuming',
                    'errored',
                    'terminated',
                  ])
                  .meta({ description: "The sandbox's current status." }),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxWithCursorSchema)),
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
      z
        .object({
          ownerId: z
            .string()
            .meta({ description: 'The ID of the workspace the sandbox belongs to.' }),
          sandboxGroupId: Paths1sandboxesGetParameters1Schema.meta({
            description:
              "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
          }).exactOptional(),
          name: z
            .string()
            .max(64)
            .meta({
              description:
                'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
            })
            .exactOptional(),
          networkPolicy: z
            .object({
              type: z
                .enum(['allow-all', 'deny-all', 'allow-list'])
                .meta({
                  description:
                    'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                })
                .meta({
                  description:
                    "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
                })
                .exactOptional(),
              default: z
                .lazy(
                  () =>
                    Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                )
                .meta({
                  description: 'A deprecated alias for `type`. Use `type` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              rules: z
                .array(
                  z
                    .object({
                      domain: z
                        .string()
                        .max(253)
                        .meta({
                          description:
                            'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                          examples: ['*.bar.local'],
                        }),
                      protocol: z
                        .literal('https')
                        .default('https')
                        .meta({
                          description:
                            'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'A destination that sandboxes can access when the network policy is `allow-list`.',
                    }),
                )
                .max(100)
                .meta({
                  description:
                    'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
            })
            .exactOptional(),
          plan: z
            .union([
              z
                .enum(['starter', 'standard', 'pro', '1c-2g', '2c-4g', '4c-8g', '8c-16g'])
                .meta({
                  description:
                    'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
                }),
              z.string(),
            ])
            .meta({
              description: 'The compute plan for the sandbox. See `sandboxPlan` for known values.',
            })
            .exactOptional(),
          timeoutSeconds: z
            .int()
            .meta({
              description:
                "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
            })
            .exactOptional(),
          idleTimeoutSeconds: z
            .int()
            .min(0)
            .max(86400)
            .meta({
              description:
                "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
            })
            .exactOptional(),
          env: z
            .record(z.string(), z.string())
            .meta({ description: 'The environment variables to set when creating the sandbox.' })
            .exactOptional(),
          snapshotId: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema.meta(
            {
              description:
                "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
            },
          ).exactOptional(),
          snapshotName: z
            .lazy(
              () =>
                Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
            )
            .meta({
              description:
                'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
            })
            .exactOptional(),
          buildId: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema.meta({
            description:
              'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
          }).exactOptional(),
          buildName: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description:
                'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
        }),
    )
    .output(
      z.intersection(
        z
          .object({
            id: Paths1sandboxes1SandboxIdParameters0Schema,
            name: z
              .string()
              .nullable()
              .meta({ description: 'The label set when the sandbox was created.' })
              .exactOptional(),
            sandboxGroupId: Paths1sandboxesGetParameters1Schema.meta({
              description: 'The ID of the sandbox group this sandbox belongs to.',
            }).exactOptional(),
            status: z.lazy(() => Paths1sandboxesGetParameters5SchemaItems),
            plan: z
              .union([
                z.lazy(
                  () =>
                    Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
                ),
                z.string(),
              ])
              .meta({
                description: "The sandbox's compute plan. See `sandboxPlan` for known values.",
              }),
            networkPolicy: z
              .object({
                type: z
                  .lazy(
                    () =>
                      Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                  )
                  .meta({
                    description:
                      'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                  }),
                default: z
                  .lazy(
                    () =>
                      Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                  )
                  .meta({
                    description:
                      'A deprecated alias for `type`, returned with the same value. Read `type` instead.',
                    deprecated: true,
                  })
                  .exactOptional(),
                rules: z
                  .array(
                    z.lazy(
                      () =>
                        Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesRulesItems,
                    ),
                  )
                  .max(100)
                  .meta({
                    description:
                      'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The policy that controls outbound traffic from the sandbox.' }),
            region: z
              .string()
              .meta({
                description: 'The Render region where the sandbox runs.',
                examples: ['oregon'],
              }),
            timeoutSeconds: z
              .int()
              .meta({
                description:
                  'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
                examples: [86400],
              }),
            idleTimeoutSeconds: z
              .int()
              .meta({
                description:
                  'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
                examples: [900],
              }),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The timestamp when the sandbox was created, in ISO 8601 format.',
                examples: ['2026-04-01T18:30:00Z'],
              }),
            terminatedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An isolated compute environment for running code, executing commands, and transferring files.',
          }),
        z.object({}),
      ),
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
      z.object({
        ownerId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxGroupWithCursorSchema)),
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
      z
        .object({
          ownerId: z
            .string()
            .meta({
              description: 'The ID of the workspace to create the sandbox group in.',
              examples: ['tea-cph1rs3idesc73a2b2mg'],
            }),
          name: z
            .string()
            .meta({
              description: "The sandbox group's name. Must be unique within the workspace.",
              examples: ['CI agents'],
            }),
          region: z
            .string()
            .default('oregon')
            .meta({
              description:
                "The Render region where the group's sandboxes run. Defaults to `oregon`.",
              examples: ['oregon'],
            })
            .exactOptional(),
          environmentId: z
            .string()
            .meta({
              description:
                "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
              examples: ['evm-cph1rs3idesc73a2b2mg'],
            })
            .exactOptional(),
        })
        .meta({ description: 'The sandbox group to create.' }),
    )
    .output(
      z
        .object({
          id: Paths1sandboxesGetParameters1Schema,
          ownerId: z
            .string()
            .meta({
              description: 'The ID of the workspace this group belongs to.',
              examples: ['tea-cph1rs3idesc73a2b2mg'],
            }),
          name: z
            .string()
            .meta({ description: "The sandbox group's name.", examples: ['Default'] }),
          region: z
            .string()
            .meta({
              description: "The Render region where the group's sandboxes run.",
              examples: ['oregon'],
            }),
          isDefault: z
            .boolean()
            .meta({
              description:
                "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
            }),
          environmentId: z
            .string()
            .nullable()
            .meta({
              description:
                "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
            })
            .exactOptional(),
          concurrencyLimit: z
            .int()
            .min(1)
            .meta({
              description:
                "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
            }),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The timestamp when the sandbox group was created, in ISO 8601 format.',
              examples: ['2026-07-02T18:30:00Z'],
            }),
          updatedAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp when the sandbox group was last updated, in ISO 8601 format.',
              examples: ['2026-07-02T18:30:00Z'],
            }),
        })
        .meta({
          description:
            'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
        }),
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
      z.object({
        sandboxId: z
          .string()
          .regex(/^sbx-[0-9a-v]{25}$/)
          .meta({
            description: 'The ID of the sandbox.',
            examples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'],
          }),
        ownerId: z.string().exactOptional(),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(ExecutionWithCursorSchema)),
  getSandboxesSandboxIdExecsExecId: oc
    .route({
      method: 'GET',
      path: '/sandboxes/{sandboxId}/execs/{execId}',
      tags: ['Sandboxes'],
      summary: 'Retrieve execution',
      description: 'Retrieve one execution record for the sandbox.',
    })
    .input(
      z.object({
        execId: z
          .string()
          .regex(/^exe-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox execution.',
            examples: ['exe-cph1rs3idesc73a2b2mg'],
          }),
      }),
    )
    .output(
      z
        .object({
          id: Paths1sandboxes1SandboxId1execs1ExecIdParameters1Schema,
          sandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
          type: z
            .enum(['runs', 'files'])
            .meta({ description: 'Whether the execution is a command run or a file transfer.' }),
          operation: z
            .enum(['sync', 'stream', 'upload', 'download'])
            .meta({
              description:
                'The command run or file transfer operation authorized by the connect token.',
            }),
          command: z
            .string()
            .meta({
              description:
                'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
            })
            .exactOptional(),
          userId: z
            .string()
            .meta({
              description: 'The ID of the user the execution token was created for.',
              examples: ['usr-cph1rs3idesc73a2b2mg'],
            }),
          startedAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp when the execution token was created, in ISO 8601 format.',
              examples: ['2026-08-01T10:00:00Z'],
            }),
          stoppedAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
              examples: ['2026-08-01T10:05:00Z'],
            })
            .exactOptional(),
          exitCode: z
            .int()
            .meta({
              description: 'The execution exit code. Omitted until a result is available.',
              examples: [0],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
        }),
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
      z
        .object({
          kind: z
            .lazy(
              () =>
                Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind,
            )
            .default('runtime')
            .meta({ description: 'The state to capture in the snapshot. Defaults to `runtime`.' })
            .exactOptional(),
          name: z
            .string()
            .min(1)
            .max(64)
            .meta({
              description:
                'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
              examples: ['gold'],
            })
            .exactOptional(),
          ttlSeconds: z
            .int()
            .min(0)
            .meta({
              description:
                "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
            })
            .exactOptional(),
          expiresAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
              deprecated: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the sandbox snapshot to capture.' }),
    )
    .output(
      z
        .object({
          id: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
          sandboxGroupId: Paths1sandboxesGetParameters1Schema,
          sourceSandboxId: Paths1sandboxes1SandboxIdParameters0Schema.meta({
            description:
              'The ID of the sandbox this snapshot was captured from, recorded for reference.',
          }),
          name: z
            .lazy(
              () =>
                Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
            )
            .nullable()
            .meta({
              description:
                'The name assigned when the snapshot was created. Cannot be changed. Null if no name was provided.',
            })
            .exactOptional(),
          kind: z
            .enum(['filesystem', 'runtime'])
            .meta({
              description:
                'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
            }),
          status: z.lazy(
            () => Paths1sandboxGroups1SandboxGroupId1snapshotsGetParameters4SchemaItems,
          ),
          plan: z
            .union([
              z.lazy(
                () =>
                  Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
              ),
              z.string(),
            ])
            .meta({
              description:
                "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
            }),
          requestedAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The timestamp when the snapshot was requested, in ISO 8601 format.',
            }),
          capturedAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
            })
            .exactOptional(),
          expiresAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
            }),
          ttlSeconds: z
            .int()
            .min(0)
            .meta({
              description:
                "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
            })
            .exactOptional(),
          sizeBytes: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .meta({
              description:
                'The size of the snapshot, in bytes. Null until the snapshot is `available`.',
            })
            .exactOptional(),
          error: z
            .string()
            .nullable()
            .meta({
              description: 'The reason the snapshot failed. Null unless its status is `failed`.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A saved filesystem or runtime state that can be used to create another sandbox.',
        }),
    ),
  getSandboxGroupsSandboxGroupId: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}',
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox group',
      description: 'Retrieve a sandbox group by ID.',
    })
    .input(z.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }))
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
      z.object({
        sandboxGroupId: Paths1sandboxesGetParameters1Schema,
        concurrencyLimit: z
          .int()
          .min(1)
          .meta({
            description:
              "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
            examples: [10],
          }),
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
      z
        .array(
          Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
        )
        .max(25),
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
      z
        .object({
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: z
            .string()
            .meta({
              description:
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
            }),
          value: z
            .string()
            .max(5120)
            .meta({ description: 'The secret value to store, up to 5 KiB (5120 UTF-8 bytes).' }),
          enabled: z
            .boolean()
            .default(true)
            .meta({
              description: 'Whether this credential is enabled for injection. Defaults to `true`.',
            })
            .exactOptional(),
          methods: z
            .array(z.string())
            .meta({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
            })
            .exactOptional(),
          paths: z
            .array(z.string())
            .meta({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
            })
            .exactOptional(),
          injection: z
            .object({
              type: z
                .enum(['header', 'basic', 'cookie', 'query'])
                .meta({
                  description:
                    'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
                }),
              name: z
                .string()
                .meta({
                  description:
                    'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
                })
                .exactOptional(),
              template: z
                .string()
                .meta({
                  description:
                    'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
                  examples: ['Bearer ${SECRET}'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Settings for injecting the secret value into matching outbound HTTPS requests.',
            }),
        })
        .meta({
          description:
            'The credential configuration to create, including request matching and injection settings.',
        }),
    )
    .output(
      z
        .object({
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: z
            .string()
            .meta({
              description:
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
              examples: ['api.render.com'],
            }),
          version: z
            .lazy(
              () =>
                Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
            )
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Whether this credential is enabled for injection.' }),
          methods: z
            .array(z.string())
            .meta({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
            }),
          paths: z
            .array(z.string())
            .meta({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
            }),
          injection: z.lazy(
            () =>
              Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
          ),
        })
        .meta({
          description:
            'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
        }),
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
      z.object({
        credentialId: z
          .string()
          .regex(/^[A-Za-z0-9._~-]+$/)
          .min(1)
          .meta({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            examples: ['my-inference-key'],
          }),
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
      z.object({
        credentialId: z
          .string()
          .regex(/^[A-Za-z0-9._~-]+$/)
          .min(1)
          .meta({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            examples: ['my-inference-key'],
          }),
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
      z.object({
        credentialId: z
          .string()
          .regex(/^[A-Za-z0-9._~-]+$/)
          .min(1)
          .meta({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            examples: ['my-inference-key'],
          }),
        value: z
          .string()
          .max(5120)
          .meta({
            description:
              'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({
            description:
              'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether this credential is enabled for injection. Omit to preserve the current setting.',
          })
          .exactOptional(),
        methods: z
          .array(z.string())
          .meta({
            description:
              'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
          })
          .exactOptional(),
        paths: z
          .array(z.string())
          .meta({
            description:
              'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
          })
          .exactOptional(),
        injection: z
          .lazy(
            () =>
              Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
          )
          .exactOptional(),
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
      z.array(
        z
          .object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n))
              .meta({
                description:
                  'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
              }),
            updatedAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp when this credential version was created, in ISO 8601 format.',
              }),
            updatedBy: z
              .string()
              .meta({
                description:
                  'The ID of the authenticated identity that created this credential version.',
              }),
            fingerprint: z
              .string()
              .regex(/^[0-9a-f]{64}$/)
              .meta({
                description:
                  'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
              }),
            restoredFromVersionId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n))
              .meta({
                description:
                  'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Metadata for a credential version. These endpoints do not return secret values.',
          }),
      ),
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
      z
        .object({
          versionId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({
              description:
                'The ID of a retained credential version to restore as a new current version.',
            }),
        })
        .meta({ description: 'The retained credential version to restore.' }),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        name: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['pending', 'running', 'succeeded', 'failed'])
                  .meta({ description: "The sandbox build's current status." }),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxBuildWithCursorSchema)),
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
      z
        .object({
          name: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description:
                "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
            }),
          sourceImage: z
            .string()
            .meta({
              description: 'The container image to convert, specified by tag or digest.',
              examples: ['python:3.13'],
            }),
          registryCredential: z
            .object({
              username: z
                .string()
                .meta({
                  description: 'The username used to authenticate with the image registry.',
                }),
              password: z
                .string()
                .meta({
                  description: 'The password used to authenticate with the image registry.',
                }),
            })
            .meta({
              description:
                'Credentials used to pull `sourceImage` from a private registry for this build.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The source container image and settings for the sandbox build.' }),
    )
    .output(
      z
        .object({
          id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
          sandboxGroupId: Paths1sandboxesGetParameters1Schema,
          name: z
            .string()
            .meta({
              description:
                'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
            }),
          source: z
            .object({
              repository: z
                .string()
                .meta({
                  description: 'The registry and repository path containing the source image.',
                  examples: ['docker.io/library'],
                }),
              image: z
                .string()
                .meta({ description: 'The name of the source image.', examples: ['python'] }),
              reference: z
                .string()
                .meta({
                  description: 'The tag or digest identifying the source image version.',
                  examples: ['3.13'],
                }),
            })
            .meta({ description: 'The source container image used for this build.' }),
          sourceDigest: z
            .string()
            .meta({
              description: 'The digest of the source image converted by this build.',
              examples: ['sha256:c19d4a1...'],
            }),
          status: z.lazy(() => Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems),
          failureReason: z
            .string()
            .nullable()
            .meta({
              description:
                'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
            })
            .exactOptional(),
          failureCode: z
            .string()
            .nullable()
            .meta({
              description:
                'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
              examples: ['image_pull_failed'],
            })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The timestamp when the sandbox build was created, in ISO 8601 format.',
            }),
          finishedAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A build that converts a container image into an image that sandboxes can use.',
        }),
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
      z.object({
        buildId: z
          .string()
          .regex(/^sbb-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox build.',
            examples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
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
      z.object({
        buildId: z
          .string()
          .regex(/^sbb-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox build.',
            examples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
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
      z.object({
        ownerId: z.string(),
        name: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['creating', 'available', 'failed'])
                  .meta({ description: "The snapshot's current status." }),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxSnapshotWithCursorSchema)),
  getSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: oc
    .route({
      method: 'GET',
      path: '/sandbox-groups/{sandboxGroupId}/snapshots/{snapshotId}',
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox snapshot',
      description: 'Retrieve a snapshot by ID.',
    })
    .input(
      z.object({
        snapshotId: z
          .string()
          .regex(/^snp-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox snapshot.',
            examples: ['snp-cph1rs3idesc73a2b2mg'],
          }),
        ownerId: z.string().exactOptional(),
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
      z.object({
        snapshotId: z
          .string()
          .regex(/^snp-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox snapshot.',
            examples: ['snp-cph1rs3idesc73a2b2mg'],
          }),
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
    .input(z.object({ operation: z.enum(['sync', 'stream']) }))
    .output(
      z
        .object({
          executionId: z
            .string()
            .meta({
              description: 'The ID of the sandbox execution.',
              examples: ['exe-cph1rs3idesc73a2b2mg'],
            }),
          token: z
            .string()
            .meta({
              description:
                'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
            }),
          uri: z
            .url()
            .meta({
              description:
                'The URL to send the authorized command run or file transfer request to.',
              examples: ['https://sbx-abc123.oregon.sandbox.onrender.com/runs/stream'],
            }),
          method: z
            .string()
            .meta({
              description: 'The HTTP method to use when sending the request to `uri`.',
              examples: ['POST'],
            }),
          expiresAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
              examples: ['2026-07-10T12:00:00Z'],
            }),
        })
        .meta({
          description:
            'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
        }),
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
    .input(z.object({ operation: z.enum(['upload', 'download']), path: z.string() }))
    .output(
      Paths1sandboxes1SandboxId1runs1Operation1tokenPostResponses201ContentApplication1jsonSchema,
    ),
}
