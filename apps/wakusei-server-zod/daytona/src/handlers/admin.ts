import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ regionId: z.string().exactOptional() }))
  .output(z.array(RunnerFullSchema))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminRunnersIdScheduling = os
  .route({
    method: 'PATCH',
    path: '/admin/runners/{id}/scheduling',
    tags: ['admin'],
    summary: 'Update runner scheduling status',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminSandboxSandboxIdRecover = os
  .route({
    method: 'POST',
    path: '/admin/sandbox/{sandboxId}/recover',
    tags: ['admin'],
    summary: 'Recover sandbox from error state as an admin',
    successDescription: 'Recovery initiated',
  })
  .input(z.object({ sandboxId: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersId = os
  .route({
    method: 'GET',
    path: '/admin/users/{id}',
    tags: ['admin'],
    summary: 'Get user by ID',
    successDescription: 'User details',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      organizationId: z.string(),
      eventType: WebhookEventSchema.meta({
        description: 'The type of event being sent',
        examples: ['sandbox.created'],
      }),
      payload: z
        .object({})
        .meta({
          description: 'The payload data to send',
          examples: [{ id: 'sandbox-123', name: 'My Sandbox' }],
        }),
      eventId: z
        .string()
        .meta({
          description: 'Optional event ID for idempotency',
          examples: ['evt_1234567890abcdef'],
        })
        .exactOptional(),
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
  .input(z.object({ organizationId: z.string(), messageId: z.string() }))
  .output(z.array(z.object({})))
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
  .input(z.object({ organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDockerRegistryIdSetDefault = os
  .route({
    method: 'POST',
    path: '/admin/docker-registry/{id}/set-default',
    tags: ['admin'],
    summary: 'Set default registry',
    successDescription: 'The docker registry has been set as default.',
  })
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ imageName: z.string() }))
  .output(z.boolean())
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
    z.object({
      id: z.string(),
      general: z
        .boolean()
        .meta({ description: 'Whether the snapshot is general', examples: [true] }),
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
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        )
        .default(100)
        .exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      organizationId: z.string(),
      regionId: z.string(),
      sandboxClass: SandboxClassSchema,
      totalCpuQuota: z.number(),
      totalMemoryQuota: z.number(),
      totalDiskQuota: z.number(),
      totalGpuQuota: z.number(),
      allowedGpuTypes: z.array(GpuTypeSchema).nullable().exactOptional(),
      maxCpuPerSandbox: z.number().nullable().exactOptional(),
      maxMemoryPerSandbox: z.number().nullable().exactOptional(),
      maxDiskPerSandbox: z.number().nullable().exactOptional(),
      maxDiskPerNonEphemeralSandbox: z.number().nullable().exactOptional(),
      maxCpuPerGpuSandbox: z.number().nullable().exactOptional(),
      maxMemoryPerGpuSandbox: z.number().nullable().exactOptional(),
      maxDiskPerGpuSandbox: z.number().nullable().exactOptional(),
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
    z.object({
      organizationId: z.string(),
      regionId: z.string(),
      sandboxClass: SandboxClassSchema.exactOptional(),
      totalCpuQuota: z.number().nullable(),
      totalMemoryQuota: z.number().nullable(),
      totalDiskQuota: z.number().nullable(),
      totalGpuQuota: z.number().nullable(),
      allowedGpuTypes: z.array(GpuTypeSchema).nullable().exactOptional(),
      maxCpuPerSandbox: z.number().nullable().exactOptional(),
      maxMemoryPerSandbox: z.number().nullable().exactOptional(),
      maxDiskPerSandbox: z.number().nullable().exactOptional(),
      maxDiskPerNonEphemeralSandbox: z.number().nullable().exactOptional(),
      maxCpuPerGpuSandbox: z.number().nullable().exactOptional(),
      maxMemoryPerGpuSandbox: z.number().nullable().exactOptional(),
      maxDiskPerGpuSandbox: z.number().nullable().exactOptional(),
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
    z.object({
      organizationId: z.string(),
      regionId: z.string(),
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
    z.object({
      organizationId: z.string(),
      regionId: z.string(),
      sandboxClass: SandboxClassSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
