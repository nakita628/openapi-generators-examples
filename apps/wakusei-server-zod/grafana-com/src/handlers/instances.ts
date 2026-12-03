import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateServiceAccountBodyIsDisabledSchema,
  FormattedApiInstanceConnectionsSchema,
  FormattedApiInstancePluginSchema,
  FormattedApiInstanceReadinessSchema,
  FormattedApiInstanceSchema,
  GetInstancePlugins200ResponseSchema,
  GetInstances200ResponseSchema,
  InstanceUsersResponseSchema,
  NewApiKeyResultSchema,
  PostInstancesRequestSchema,
  ServiceAccountDTOSchema,
  ServiceAccountProfileDTOSchema,
  ServiceAccountSearchResponseSchema,
  TokenDTOSchema,
} from '../components'

export const getInstances = os
  .route({
    method: 'GET',
    path: '/instances',
    tags: ['instances'],
    summary: 'Get a list of instances',
  })
  .input(
    z.object({
      cluster: z.string().exactOptional(),
      clusterIdIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      direction: z.enum(['asc', 'desc']).exactOptional(),
      hosted: z.stringbool().exactOptional(),
      id: z.string().exactOptional(),
      idIn: z.string().exactOptional(),
      idMin: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      includeLabels: z.stringbool().exactOptional(),
      includePromCurrentActiveSeries: z.stringbool().exactOptional(),
      labels: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      nameIn: z.string().exactOptional(),
      orderBy: z
        .enum([
          'id',
          'name',
          'version',
          'createdAt',
          'runningVersion',
          'billingActiveUsers',
          'billingGrafanaActiveUsers',
          'billingOnCallActiveUsers',
          'currentActiveUsers',
          'currentActiveAdminUsers',
          'currentActiveEditorUsers',
          'currentActiveViewerUsers',
        ])
        .exactOptional(),
      orgId: z.string().exactOptional(),
      orgIdIn: z.string().exactOptional(),
      orgSlug: z.string().exactOptional(),
      orgSlugIn: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      plan: z.string().exactOptional(),
      planIn: z.string().exactOptional(),
      planNot: z.string().exactOptional(),
      region: z.string().exactOptional(),
      regionIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      slug: z.string().exactOptional(),
      slugIn: z.string().exactOptional(),
      status: z.string().exactOptional(),
      updatedOrCreatedAtMin: z.iso.datetime({ offset: true }).exactOptional(),
      url: z.string().exactOptional(),
      version: z.string().exactOptional(),
      versionIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      versionNot: z.string().exactOptional(),
      versionNotIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(GetInstances200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstances = os
  .route({
    method: 'POST',
    path: '/instances',
    tags: ['instances'],
    summary: 'Create a new instance',
  })
  .input(PostInstancesRequestSchema)
  .output(FormattedApiInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/instances/{instanceId}',
    tags: ['instances'],
    summary: 'Gets an instance',
  })
  .input(z.object({ instanceId: z.string(), config: z.stringbool().exactOptional() }))
  .output(FormattedApiInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceId = os
  .route({
    method: 'POST',
    path: '/instances/{instanceId}',
    tags: ['instances'],
    summary: 'Updates an instance',
  })
  .input(
    z.object({
      instanceId: z.string(),
      alerts: z.boolean().exactOptional(),
      deleteProtection: z.boolean().exactOptional(),
      description: z.string().exactOptional(),
      graphite: z.boolean().exactOptional(),
      issueLink: z.string().exactOptional(),
      k6OrgId: z.int().nullable().exactOptional(),
      labels: z.record(z.string(), z.string()).exactOptional(),
      logs: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      plan: z
        .enum([
          'free',
          'free-trial',
          'gcloud',
          'enterprise',
          'advanced',
          'payg',
          'fedramp',
          'trial',
          'logsdemo',
          'starter',
          'starter-prom',
          'basic',
          'basic-prom',
          'bundled',
          'fog',
        ])
        .exactOptional(),
      prometheus: z.boolean().exactOptional(),
      reasonType: z
        .enum([
          'bug',
          'securityVulnerability',
          'customerUpgradeShy',
          'customerBreaksUseCase',
          'customerRequest',
          'other',
        ])
        .exactOptional(),
      slug: z.string().exactOptional(),
      url: z.string().exactOptional(),
      version: z.string().exactOptional(),
      waitForReadiness: z.boolean().default(true).exactOptional(),
    }),
  )
  .output(FormattedApiInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancesInstanceId = os
  .route({
    method: 'DELETE',
    path: '/instances/{instanceId}',
    tags: ['instances'],
    summary: 'Deletes an instance',
  })
  .input(z.object({ instanceId: z.string() }))
  .output(FormattedApiInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdPlugins = os
  .route({ method: 'GET', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
  .input(
    z.object({
      instanceId: z.string(),
      direction: z.enum(['asc', 'desc']).exactOptional(),
      orderBy: z.enum(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']).exactOptional(),
    }),
  )
  .output(GetInstancePlugins200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdPlugins = os
  .route({ method: 'POST', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
  .input(
    z.object({
      instanceId: z.string(),
      noRestart: z.boolean().exactOptional(),
      plugin: z.string(),
      version: z.string().exactOptional(),
    }),
  )
  .output(FormattedApiInstancePluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdPluginsPluginSlugOrId = os
  .route({
    method: 'GET',
    path: '/instances/{instanceId}/plugins/{pluginSlugOrId}',
    tags: ['instances'],
  })
  .input(z.object({ instanceId: z.string(), pluginSlugOrId: z.string() }))
  .output(FormattedApiInstancePluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdPluginsPluginSlugOrId = os
  .route({
    method: 'POST',
    path: '/instances/{instanceId}/plugins/{pluginSlugOrId}',
    tags: ['instances'],
  })
  .input(
    z.object({
      instanceId: z.string(),
      pluginSlugOrId: z.string(),
      noRestart: z.boolean().exactOptional(),
      version: z.string().exactOptional(),
    }),
  )
  .output(FormattedApiInstancePluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancesInstanceIdPluginsPluginSlugOrId = os
  .route({
    method: 'DELETE',
    path: '/instances/{instanceId}/plugins/{pluginSlugOrId}',
    tags: ['instances'],
  })
  .input(
    z.object({
      instanceId: z.string(),
      pluginSlugOrId: z.string(),
      noRestart: z.stringbool().exactOptional(),
    }),
  )
  .output(FormattedApiInstancePluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdReadiness = os
  .route({
    method: 'GET',
    path: '/instances/{instanceId}/readiness',
    tags: ['instances'],
    summary: "Gets an instance's readiness status",
  })
  .input(z.object({ instanceId: z.string() }))
  .output(FormattedApiInstanceReadinessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdConnections = os
  .route({
    method: 'GET',
    path: '/instances/{instanceId}/connections',
    tags: ['stacks'],
    summary: "Gets an instance's connectivity information (InfluxDB, OTEL, AWS private link, etc.)",
    deprecated: true,
  })
  .input(z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }))
  .output(FormattedApiInstanceConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdApiServiceaccounts = os
  .route({
    method: 'POST',
    path: '/instances/{instanceId}/api/serviceaccounts',
    tags: ['instances'],
    summary: 'Creates a service account on a Grafana instance',
  })
  .input(
    z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      isDisabled: CreateServiceAccountBodyIsDisabledSchema.exactOptional(),
      name: z.string().meta({ description: 'service account name' }),
      role: z.string().meta({ description: "the service account's role" }),
    }),
  )
  .output(ServiceAccountDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdApiServiceaccountsSearch = os
  .route({
    method: 'GET',
    path: '/instances/{instanceId}/api/serviceaccounts/search',
    tags: ['instances'],
    summary: 'Search service accounts on a Grafana instance with paging',
  })
  .input(
    z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      perpage: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'number of service accounts per page' })
        .exactOptional(),
      page: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'page number to return' })
        .exactOptional(),
      query: z
        .string()
        .meta({ description: 'filter by service account name or login' })
        .exactOptional(),
    }),
  )
  .output(ServiceAccountSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdApiServiceaccountsServiceAccountId = os
  .route({
    method: 'GET',
    path: '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}',
    tags: ['instances'],
    summary: 'Gets a service account on a Grafana instance',
  })
  .input(
    z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      serviceAccountId: z.string().meta({ description: 'id of the service account' }),
    }),
  )
  .output(ServiceAccountProfileDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountId = os
  .route({
    method: 'DELETE',
    path: '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}',
    tags: ['instances'],
    summary: 'Deletes a service account on a Grafana instance',
    successStatus: 204,
  })
  .input(
    z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      serviceAccountId: z.string().meta({ description: 'id of the service account' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens = os
  .route({
    method: 'GET',
    path: '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens',
    tags: ['instances'],
    summary: "Get a service account's tokens on a Grafana instance",
  })
  .input(
    z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      serviceAccountId: z.string().meta({ description: 'id of the service account' }),
    }),
  )
  .output(z.array(TokenDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens = os
  .route({
    method: 'POST',
    path: '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens',
    tags: ['instances'],
    summary: 'Creates a service account token on a Grafana instance',
  })
  .input(
    z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      name: z.string().meta({ description: 'service account token name' }),
      secondsToLive: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'seconds until expiry; omit for no expiry' })
        .exactOptional(),
    }),
  )
  .output(NewApiKeyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId = os
  .route({
    method: 'DELETE',
    path: '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens/{tokenId}',
    tags: ['instances'],
    summary: 'Delete a service account token on a Grafana instance',
    successStatus: 204,
  })
  .input(
    z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      tokenId: z.string().meta({ description: 'id of the service account token' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdUsers = os
  .route({
    method: 'GET',
    path: '/instances/{instanceId}/users',
    tags: ['instances'],
    summary: 'Gets instance active users',
  })
  .input(
    z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      active: z
        .string()
        .meta({
          description: 'only return users seen in the last month, ignored when activeSince is set',
        })
        .exactOptional(),
      activeSince: z
        .string()
        .meta({ description: 'only return users seen since this timestamp' })
        .exactOptional(),
      includeInternal: z
        .string()
        .meta({ description: 'include Grafana Labs internal users' })
        .exactOptional(),
    }),
  )
  .output(InstanceUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
