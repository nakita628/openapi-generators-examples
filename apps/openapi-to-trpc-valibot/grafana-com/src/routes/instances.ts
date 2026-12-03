import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const instancesRouter = t.router({
  getInstances: t.procedure
    .input(
      v.partial(
        v.object({
          cluster: v.string(),
          clusterIdIn: v.array(v.pipe(v.number(), v.integer())),
          cursor: v.pipe(v.number(), v.integer()),
          direction: v.picklist(['asc', 'desc']),
          hosted: v.boolean(),
          id: v.string(),
          idIn: v.string(),
          idMin: v.pipe(v.number(), v.integer()),
          includeLabels: v.boolean(),
          includePromCurrentActiveSeries: v.boolean(),
          labels: v.array(v.string()),
          name: v.string(),
          nameIn: v.string(),
          orderBy: v.picklist([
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
          orgId: v.string(),
          orgIdIn: v.string(),
          orgSlug: v.string(),
          orgSlugIn: v.string(),
          page: v.pipe(v.number(), v.integer()),
          pageSize: v.pipe(v.number(), v.integer()),
          plan: v.string(),
          planIn: v.string(),
          planNot: v.string(),
          region: v.string(),
          regionIn: v.array(v.string()),
          slug: v.string(),
          slugIn: v.string(),
          status: v.string(),
          updatedOrCreatedAtMin: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          url: v.string(),
          version: v.string(),
          versionIn: v.array(v.string()),
          versionNot: v.string(),
          versionNotIn: v.array(v.string()),
        }),
      ),
    )
    .output(GetInstances200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstances: t.procedure
    .input(PostInstancesRequestSchema)
    .output(FormattedApiInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceId: t.procedure
    .input(v.object({ instanceId: v.string(), config: v.optional(v.boolean()) }))
    .output(FormattedApiInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceId: t.procedure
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
        waitForReadiness: v.optional(v.boolean(), true),
      }),
    )
    .output(FormattedApiInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceId: t.procedure
    .input(v.object({ instanceId: v.string() }))
    .output(FormattedApiInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdPlugins: t.procedure
    .input(
      v.object({
        instanceId: v.string(),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        orderBy: v.optional(v.picklist(['instanceId', 'pluginId', 'pluginSlug', 'pluginName'])),
      }),
    )
    .output(GetInstancePlugins200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdPlugins: t.procedure
    .input(
      v.object({
        instanceId: v.string(),
        noRestart: v.optional(v.boolean()),
        plugin: v.string(),
        version: v.optional(v.string()),
      }),
    )
    .output(FormattedApiInstancePluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(v.object({ instanceId: v.string(), pluginSlugOrId: v.string() }))
    .output(FormattedApiInstancePluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(
      v.object({
        instanceId: v.string(),
        pluginSlugOrId: v.string(),
        noRestart: v.optional(v.boolean()),
        version: v.optional(v.string()),
      }),
    )
    .output(FormattedApiInstancePluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(
      v.object({
        instanceId: v.string(),
        pluginSlugOrId: v.string(),
        noRestart: v.optional(v.boolean()),
      }),
    )
    .output(FormattedApiInstancePluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdReadiness: t.procedure
    .input(v.object({ instanceId: v.string() }))
    .output(FormattedApiInstanceReadinessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdConnections: t.procedure
    .input(
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    )
    .output(FormattedApiInstanceConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdApiServiceaccounts: t.procedure
    .input(
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        isDisabled: v.optional(CreateServiceAccountBodyIsDisabledSchema),
        name: v.pipe(v.string(), v.description('service account name')),
        role: v.pipe(v.string(), v.description("the service account's role")),
      }),
    )
    .output(ServiceAccountDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsSearch: t.procedure
    .input(
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        perpage: v.optional(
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
            v.description('number of service accounts per page'),
          ),
        ),
        page: v.optional(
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
            v.description('page number to return'),
          ),
        ),
        query: v.optional(
          v.pipe(v.string(), v.description('filter by service account name or login')),
        ),
      }),
    )
    .output(ServiceAccountSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsServiceAccountId: t.procedure
    .input(
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    )
    .output(ServiceAccountProfileDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountId: t.procedure
    .input(
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: t.procedure
    .input(
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    )
    .output(v.array(TokenDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId: t.procedure
    .input(
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
        tokenId: v.pipe(v.string(), v.description('id of the service account token')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdUsers: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
