import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdminCreateRunnerSchema,
  AdminGetWebhookStatus200ResponseSchema,
  CreateRunnerResponseSchema,
  CreateUserSchema,
  DockerRegistrySchema,
  GpuTypeSchema,
  PaginatedAuditLogsSchema,
  RegionQuotaSchema,
  RunnerFullSchema,
  SandboxClassSchema,
  SandboxSchema,
  SnapshotDtoSchema,
  UserSchema,
  WebhookEventSchema,
} from '../components'

export const getAdminRunners = os
  .route({ method: 'GET', path: '/admin/runners', tags: ['admin'], summary: 'List all runners' })
  .input(v.object({ regionId: v.optional(v.string()) }))
  .output(v.array(RunnerFullSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRunners = os
  .route({
    method: 'POST',
    path: '/admin/runners',
    tags: ['admin'],
    summary: 'Create runner',
    successStatus: 201,
  })
  .input(AdminCreateRunnerSchema)
  .output(CreateRunnerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRunnersId = os
  .route({
    method: 'GET',
    path: '/admin/runners/{id}',
    tags: ['admin'],
    summary: 'Get runner by ID',
  })
  .input(v.object({ id: v.string() }))
  .output(RunnerFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRunnersId = os
  .route({
    method: 'DELETE',
    path: '/admin/runners/{id}',
    tags: ['admin'],
    summary: 'Delete runner',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminRunnersIdScheduling = os
  .route({
    method: 'PATCH',
    path: '/admin/runners/{id}/scheduling',
    tags: ['admin'],
    summary: 'Update runner scheduling status',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminSandboxSandboxIdRecover = os
  .route({
    method: 'POST',
    path: '/admin/sandbox/{sandboxId}/recover',
    tags: ['admin'],
    summary: 'Recover sandbox from error state as an admin',
    successDescription: 'Recovery initiated',
  })
  .input(v.object({ sandboxId: v.string() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsers = os
  .route({ method: 'GET', path: '/admin/users', tags: ['admin'], summary: 'List all users' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsers = os
  .route({
    method: 'POST',
    path: '/admin/users',
    tags: ['admin'],
    summary: 'Create user',
    successStatus: 201,
  })
  .input(CreateUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsersIdRegenerateKeyPair = os
  .route({
    method: 'POST',
    path: '/admin/users/{id}/regenerate-key-pair',
    tags: ['admin'],
    summary: 'Regenerate user key pair',
    successStatus: 201,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersId = os
  .route({
    method: 'GET',
    path: '/admin/users/{id}',
    tags: ['admin'],
    summary: 'Get user by ID',
    successDescription: 'User details',
  })
  .input(v.object({ id: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminWebhooksOrganizationsOrganizationIdSend = os
  .route({
    method: 'POST',
    path: '/admin/webhooks/organizations/{organizationId}/send',
    tags: ['admin'],
    summary: 'Send a webhook message to an organization',
    successDescription: 'Webhook message sent successfully',
  })
  .input(
    v.object({
      organizationId: v.string(),
      eventType: v.pipe(
        WebhookEventSchema,
        v.description('The type of event being sent'),
        v.metadata({ examples: ['sandbox.created'] }),
      ),
      payload: v.pipe(
        v.object({}),
        v.description('The payload data to send'),
        v.metadata({ examples: [{ id: 'sandbox-123', name: 'My Sandbox' }] }),
      ),
      eventId: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional event ID for idempotency'),
          v.metadata({ examples: ['evt_1234567890abcdef'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts = os
  .route({
    method: 'GET',
    path: '/admin/webhooks/organizations/{organizationId}/messages/{messageId}/attempts',
    tags: ['admin'],
    summary: 'Get delivery attempts for a webhook message',
    successDescription: 'List of delivery attempts',
  })
  .input(v.object({ organizationId: v.string(), messageId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminWebhooksStatus = os
  .route({
    method: 'GET',
    path: '/admin/webhooks/status',
    tags: ['admin'],
    summary: 'Get webhook service status',
    successDescription: 'Webhook service status',
  })
  .output(AdminGetWebhookStatus200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminWebhooksOrganizationsOrganizationIdInitialize = os
  .route({
    method: 'POST',
    path: '/admin/webhooks/organizations/{organizationId}/initialize',
    tags: ['admin'],
    summary: 'Initialize webhooks for an organization',
    successStatus: 201,
    successDescription: 'Webhooks initialized successfully',
  })
  .input(v.object({ organizationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDockerRegistryIdSetDefault = os
  .route({
    method: 'POST',
    path: '/admin/docker-registry/{id}/set-default',
    tags: ['admin'],
    summary: 'Set default registry',
    successDescription: 'The docker registry has been set as default.',
  })
  .input(v.object({ id: v.string() }))
  .output(DockerRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminSnapshotsCanCleanupImage = os
  .route({
    method: 'GET',
    path: '/admin/snapshots/can-cleanup-image',
    tags: ['admin'],
    summary: 'Check if an image can be cleaned up',
    successDescription: 'Boolean indicating if image can be cleaned up',
  })
  .input(v.object({ imageName: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminSnapshotsIdGeneral = os
  .route({
    method: 'PATCH',
    path: '/admin/snapshots/{id}/general',
    tags: ['admin'],
    summary: 'Set snapshot general status',
    successDescription: 'Snapshot general status has been set',
  })
  .input(
    v.object({
      id: v.string(),
      general: v.pipe(
        v.boolean(),
        v.description('Whether the snapshot is general'),
        v.metadata({ examples: [true] }),
      ),
    }),
  )
  .output(SnapshotDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminAudit = os
  .route({
    method: 'GET',
    path: '/admin/audit',
    tags: ['admin'],
    summary: 'Get all audit logs',
    successDescription: 'Paginated list of all audit logs',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(PaginatedAuditLogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminOrganizationsOrganizationIdQuotaRegionId = os
  .route({
    method: 'POST',
    path: '/admin/organizations/{organizationId}/quota/{regionId}',
    tags: ['admin'],
    summary: 'Create organization region quota',
    successStatus: 201,
    successDescription: 'Region quota created successfully',
  })
  .input(
    v.object({
      organizationId: v.string(),
      regionId: v.string(),
      sandboxClass: SandboxClassSchema,
      totalCpuQuota: v.number(),
      totalMemoryQuota: v.number(),
      totalDiskQuota: v.number(),
      totalGpuQuota: v.number(),
      allowedGpuTypes: v.optional(v.nullable(v.array(GpuTypeSchema))),
      maxCpuPerSandbox: v.optional(v.nullable(v.number())),
      maxMemoryPerSandbox: v.optional(v.nullable(v.number())),
      maxDiskPerSandbox: v.optional(v.nullable(v.number())),
      maxDiskPerNonEphemeralSandbox: v.optional(v.nullable(v.number())),
      maxCpuPerGpuSandbox: v.optional(v.nullable(v.number())),
      maxMemoryPerGpuSandbox: v.optional(v.nullable(v.number())),
      maxDiskPerGpuSandbox: v.optional(v.nullable(v.number())),
    }),
  )
  .output(RegionQuotaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminOrganizationsOrganizationIdQuotaRegionId = os
  .route({
    method: 'PATCH',
    path: '/admin/organizations/{organizationId}/quota/{regionId}',
    tags: ['admin'],
    summary: 'Update organization region quota',
    successStatus: 204,
    successDescription: 'Region quota updated successfully',
  })
  .input(
    v.object({
      organizationId: v.string(),
      regionId: v.string(),
      sandboxClass: v.optional(SandboxClassSchema),
      totalCpuQuota: v.nullable(v.number()),
      totalMemoryQuota: v.nullable(v.number()),
      totalDiskQuota: v.nullable(v.number()),
      totalGpuQuota: v.nullable(v.number()),
      allowedGpuTypes: v.optional(v.nullable(v.array(GpuTypeSchema))),
      maxCpuPerSandbox: v.optional(v.nullable(v.number())),
      maxMemoryPerSandbox: v.optional(v.nullable(v.number())),
      maxDiskPerSandbox: v.optional(v.nullable(v.number())),
      maxDiskPerNonEphemeralSandbox: v.optional(v.nullable(v.number())),
      maxCpuPerGpuSandbox: v.optional(v.nullable(v.number())),
      maxMemoryPerGpuSandbox: v.optional(v.nullable(v.number())),
      maxDiskPerGpuSandbox: v.optional(v.nullable(v.number())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass = os
  .route({
    method: 'GET',
    path: '/admin/organizations/{organizationId}/quota/{regionId}/{sandboxClass}',
    tags: ['admin'],
    summary: 'Get organization region quota',
    successDescription: 'Region quota',
  })
  .input(
    v.object({
      organizationId: v.string(),
      regionId: v.string(),
      sandboxClass: SandboxClassSchema,
    }),
  )
  .output(RegionQuotaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass = os
  .route({
    method: 'DELETE',
    path: '/admin/organizations/{organizationId}/quota/{regionId}/{sandboxClass}',
    tags: ['admin'],
    summary: 'Delete organization region quota',
    successStatus: 204,
    successDescription: 'Region quota deleted successfully',
  })
  .input(
    v.object({
      organizationId: v.string(),
      regionId: v.string(),
      sandboxClass: SandboxClassSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
