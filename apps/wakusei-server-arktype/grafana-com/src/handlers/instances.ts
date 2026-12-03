import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cluster?': type('string'),
      'clusterIdIn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'direction?': type("'asc' | 'desc'"),
      'hosted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string'),
      'idIn?': type('string'),
      'idMin?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'includeLabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includePromCurrentActiveSeries?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labels?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': type('string'),
      'nameIn?': type('string'),
      'orderBy?': type(
        "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
      ),
      'orgId?': type('string'),
      'orgIdIn?': type('string'),
      'orgSlug?': type('string'),
      'orgSlugIn?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'plan?': type('string'),
      'planIn?': type('string'),
      'planNot?': type('string'),
      'region?': type('string'),
      'regionIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'slug?': type('string'),
      'slugIn?': type('string'),
      'status?': type('string'),
      'updatedOrCreatedAtMin?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': type('string'),
      'version?': type('string'),
      'versionIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'versionNot?': type('string'),
      'versionNotIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      instanceId: type('string'),
      'config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      instanceId: type('string'),
      'alerts?': type('boolean'),
      'deleteProtection?': type('boolean'),
      'description?': type('string'),
      'graphite?': type('boolean'),
      'issueLink?': type('string'),
      'k6OrgId?': type('number.integer | null'),
      'labels?': type({ '[string]': 'string' }),
      'logs?': type('boolean'),
      'name?': type('string'),
      'plan?': type(
        "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
      ),
      'prometheus?': type('boolean'),
      'reasonType?': type(
        "'bug' | 'securityVulnerability' | 'customerUpgradeShy' | 'customerBreaksUseCase' | 'customerRequest' | 'other'",
      ),
      'slug?': type('string'),
      'url?': type('string'),
      'version?': type('string'),
      'waitForReadiness?': type('boolean'),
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
  .input(type({ instanceId: type('string') }))
  .output(FormattedApiInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesInstanceIdPlugins = os
  .route({ method: 'GET', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
  .input(
    type({
      instanceId: type('string'),
      'direction?': type("'asc' | 'desc'"),
      'orderBy?': type("'instanceId' | 'pluginId' | 'pluginSlug' | 'pluginName'"),
    }),
  )
  .output(GetInstancePlugins200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdPlugins = os
  .route({ method: 'POST', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
  .input(
    type({
      instanceId: type('string'),
      'noRestart?': type('boolean'),
      plugin: type('string'),
      'version?': type('string'),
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
  .input(type({ instanceId: type('string'), pluginSlugOrId: type('string') }))
  .output(FormattedApiInstancePluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdPluginsPluginSlugOrId = os
  .route({
    method: 'POST',
    path: '/instances/{instanceId}/plugins/{pluginSlugOrId}',
    tags: ['instances'],
  })
  .input(
    type({
      instanceId: type('string'),
      pluginSlugOrId: type('string'),
      'noRestart?': type('boolean'),
      'version?': type('string'),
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
    type({
      instanceId: type('string'),
      pluginSlugOrId: type('string'),
      'noRestart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ instanceId: type('string') }))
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
  .input(type({ instanceId: type('string').describe('id or slug of the instance') }))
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
    type({
      instanceId: type('string').describe('id or slug of the instance'),
      'isDisabled?': CreateServiceAccountBodyIsDisabledSchema,
      name: type('string').describe('service account name'),
      role: type('string').describe("the service account's role"),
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
    type({
      instanceId: type('string').describe('id or slug of the instance'),
      'perpage?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('number of service accounts per page'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('page number to return'),
      'query?': type('string').describe('filter by service account name or login'),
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
    type({
      instanceId: type('string').describe('id or slug of the instance'),
      serviceAccountId: type('string').describe('id of the service account'),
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
    type({
      instanceId: type('string').describe('id or slug of the instance'),
      serviceAccountId: type('string').describe('id of the service account'),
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
    type({
      instanceId: type('string').describe('id or slug of the instance'),
      serviceAccountId: type('string').describe('id of the service account'),
    }),
  )
  .output(type(TokenDTOSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens = os
  .route({
    method: 'POST',
    path: '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens',
    tags: ['instances'],
    summary: 'Creates a service account token on a Grafana instance',
  })
  .input(
    type({
      instanceId: type('string').describe('id or slug of the instance'),
      serviceAccountId: type('string').describe('id of the service account'),
      name: type('string').describe('service account token name'),
      'secondsToLive?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('seconds until expiry; omit for no expiry'),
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
    type({
      instanceId: type('string').describe('id or slug of the instance'),
      serviceAccountId: type('string').describe('id of the service account'),
      tokenId: type('string').describe('id of the service account token'),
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
    type({
      instanceId: type('string').describe('id or slug of the instance'),
      'active?': type('string').describe(
        'only return users seen in the last month, ignored when activeSince is set',
      ),
      'activeSince?': type('string').describe('only return users seen since this timestamp'),
      'includeInternal?': type('string').describe('include Grafana Labs internal users'),
    }),
  )
  .output(InstanceUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
