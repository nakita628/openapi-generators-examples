import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'regionId?': type('string') }))
  .output(type(RunnerFullSchema).array())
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminRunnersIdScheduling = os
  .route({
    method: 'PATCH',
    path: '/admin/runners/{id}/scheduling',
    tags: ['admin'],
    summary: 'Update runner scheduling status',
    successStatus: 204,
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminSandboxSandboxIdRecover = os
  .route({
    method: 'POST',
    path: '/admin/sandbox/{sandboxId}/recover',
    tags: ['admin'],
    summary: 'Recover sandbox from error state as an admin',
    successDescription: 'Recovery initiated',
  })
  .input(type({ sandboxId: type('string') }))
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersId = os
  .route({
    method: 'GET',
    path: '/admin/users/{id}',
    tags: ['admin'],
    summary: 'Get user by ID',
    successDescription: 'User details',
  })
  .input(type({ id: type('string') }))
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
    type({
      organizationId: type('string'),
      eventType: WebhookEventSchema.describe('The type of event being sent'),
      payload: type({}).describe('The payload data to send'),
      'eventId?': type('string').describe('Optional event ID for idempotency'),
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
  .input(type({ organizationId: type('string'), messageId: type('string') }))
  .output(type(type({})).array())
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
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDockerRegistryIdSetDefault = os
  .route({
    method: 'POST',
    path: '/admin/docker-registry/{id}/set-default',
    tags: ['admin'],
    summary: 'Set default registry',
    successDescription: 'The docker registry has been set as default.',
  })
  .input(type({ id: type('string') }))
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
  .input(type({ imageName: type('string') }))
  .output(type('boolean'))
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
    type({
      id: type('string'),
      general: type('boolean').describe('Whether the snapshot is general'),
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 200'),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'nextToken?': type('string'),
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
    type({
      organizationId: type('string'),
      regionId: type('string'),
      sandboxClass: SandboxClassSchema,
      totalCpuQuota: type('number'),
      totalMemoryQuota: type('number'),
      totalDiskQuota: type('number'),
      totalGpuQuota: type('number'),
      'allowedGpuTypes?': type(type(GpuTypeSchema).array()).or('null'),
      'maxCpuPerSandbox?': type('number | null'),
      'maxMemoryPerSandbox?': type('number | null'),
      'maxDiskPerSandbox?': type('number | null'),
      'maxDiskPerNonEphemeralSandbox?': type('number | null'),
      'maxCpuPerGpuSandbox?': type('number | null'),
      'maxMemoryPerGpuSandbox?': type('number | null'),
      'maxDiskPerGpuSandbox?': type('number | null'),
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
    type({
      organizationId: type('string'),
      regionId: type('string'),
      'sandboxClass?': SandboxClassSchema,
      totalCpuQuota: type('number | null'),
      totalMemoryQuota: type('number | null'),
      totalDiskQuota: type('number | null'),
      totalGpuQuota: type('number | null'),
      'allowedGpuTypes?': type(type(GpuTypeSchema).array()).or('null'),
      'maxCpuPerSandbox?': type('number | null'),
      'maxMemoryPerSandbox?': type('number | null'),
      'maxDiskPerSandbox?': type('number | null'),
      'maxDiskPerNonEphemeralSandbox?': type('number | null'),
      'maxCpuPerGpuSandbox?': type('number | null'),
      'maxMemoryPerGpuSandbox?': type('number | null'),
      'maxDiskPerGpuSandbox?': type('number | null'),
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
    type({
      organizationId: type('string'),
      regionId: type('string'),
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
    type({
      organizationId: type('string'),
      regionId: type('string'),
      sandboxClass: SandboxClassSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
