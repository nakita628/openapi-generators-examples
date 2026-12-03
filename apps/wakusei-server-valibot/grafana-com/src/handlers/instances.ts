import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cluster: v.optional(v.string()),
      clusterIdIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      direction: v.optional(v.picklist(['asc', 'desc'])),
      hosted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      id: v.optional(v.string()),
      idIn: v.optional(v.string()),
      idMin: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      includeLabels: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includePromCurrentActiveSeries: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      labels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      name: v.optional(v.string()),
      nameIn: v.optional(v.string()),
      orderBy: v.optional(
        v.picklist([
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
        ]),
      ),
      orgId: v.optional(v.string()),
      orgIdIn: v.optional(v.string()),
      orgSlug: v.optional(v.string()),
      orgSlugIn: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      plan: v.optional(v.string()),
      planIn: v.optional(v.string()),
      planNot: v.optional(v.string()),
      region: v.optional(v.string()),
      regionIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      slug: v.optional(v.string()),
      slugIn: v.optional(v.string()),
      status: v.optional(v.string()),
      updatedOrCreatedAtMin: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      url: v.optional(v.string()),
      version: v.optional(v.string()),
      versionIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      versionNot: v.optional(v.string()),
      versionNotIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(
    v.object({
      instanceId: v.string(),
      config: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
    v.object({
      instanceId: v.string(),
      alerts: v.optional(v.boolean()),
      deleteProtection: v.optional(v.boolean()),
      description: v.optional(v.string()),
      graphite: v.optional(v.boolean()),
      issueLink: v.optional(v.string()),
      k6OrgId: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      labels: v.optional(v.record(v.string(), v.string())),
      logs: v.optional(v.boolean()),
      name: v.optional(v.string()),
      plan: v.optional(
        v.picklist([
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
        ]),
      ),
      prometheus: v.optional(v.boolean()),
      reasonType: v.optional(
        v.picklist([
          'bug',
          'securityVulnerability',
          'customerUpgradeShy',
          'customerBreaksUseCase',
          'customerRequest',
          'other',
        ]),
      ),
      slug: v.optional(v.string()),
      url: v.optional(v.string()),
      version: v.optional(v.string()),
      waitForReadiness: v.optional(v.optional(v.boolean(), true)),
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
  .input(v.object({ instanceId: v.string() }))
  .output(FormattedApiInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdPlugins = os
  .route({ method: 'GET', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
  .input(
    v.object({
      instanceId: v.string(),
      direction: v.optional(v.picklist(['asc', 'desc'])),
      orderBy: v.optional(v.picklist(['instanceId', 'pluginId', 'pluginSlug', 'pluginName'])),
    }),
  )
  .output(GetInstancePlugins200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdPlugins = os
  .route({ method: 'POST', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
  .input(
    v.object({
      instanceId: v.string(),
      noRestart: v.optional(v.boolean()),
      plugin: v.string(),
      version: v.optional(v.string()),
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
  .input(v.object({ instanceId: v.string(), pluginSlugOrId: v.string() }))
  .output(FormattedApiInstancePluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdPluginsPluginSlugOrId = os
  .route({
    method: 'POST',
    path: '/instances/{instanceId}/plugins/{pluginSlugOrId}',
    tags: ['instances'],
  })
  .input(
    v.object({
      instanceId: v.string(),
      pluginSlugOrId: v.string(),
      noRestart: v.optional(v.boolean()),
      version: v.optional(v.string()),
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
    v.object({
      instanceId: v.string(),
      pluginSlugOrId: v.string(),
      noRestart: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ instanceId: v.string() }))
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
  .input(v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }))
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
    v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      isDisabled: v.optional(CreateServiceAccountBodyIsDisabledSchema),
      name: v.pipe(v.string(), v.description('service account name')),
      role: v.pipe(v.string(), v.description("the service account's role")),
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
    v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      perpage: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('number of service accounts per page'),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('page number to return'),
        ),
      ),
      query: v.optional(
        v.pipe(v.string(), v.description('filter by service account name or login')),
      ),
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
    v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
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
    v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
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
    v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
    }),
  )
  .output(v.array(TokenDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens = os
  .route({
    method: 'POST',
    path: '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens',
    tags: ['instances'],
    summary: 'Creates a service account token on a Grafana instance',
  })
  .input(
    v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      name: v.pipe(v.string(), v.description('service account token name')),
      secondsToLive: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('seconds until expiry; omit for no expiry'),
        ),
      ),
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
    v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      tokenId: v.pipe(v.string(), v.description('id of the service account token')),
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
    v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      active: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'only return users seen in the last month, ignored when activeSince is set',
          ),
        ),
      ),
      activeSince: v.optional(
        v.pipe(v.string(), v.description('only return users seen since this timestamp')),
      ),
      includeInternal: v.optional(
        v.pipe(v.string(), v.description('include Grafana Labs internal users')),
      ),
    }),
  )
  .output(InstanceUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
