import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccessPoliciesConfigSchema,
  AccessPolicyListResponseSchema,
  AuthAccessPolicySchema,
  AuthTokenSchema,
  AuthTokenWithSecretSchema,
  CreateServiceAccountBodyIsDisabledSchema,
  FormattedApiInstanceConnectionsSchema,
  FormattedApiInstancePluginSchema,
  FormattedApiInstanceReadinessSchema,
  FormattedApiInstanceSchema,
  FormattedApiOrgPublicSchema,
  FormattedApiOrgSettingsSchema,
  FormattedApiPluginSchema,
  FormattedApiStackRegionSchema,
  FormattedOrgMembershipSchema,
  GetAccessPolicies200ResponseSchema,
  GetInstancePlugins200ResponseSchema,
  GetInstances200ResponseSchema,
  GetOrgBilledUsage200ResponseSchema,
  GetOrgStackRegions200ResponseSchema,
  GetStackRegions200ResponseSchema,
  InstanceUsersResponseSchema,
  MarketplaceLicenseRenewalResponseSchema,
  NewApiKeyResultSchema,
  OrgBilledUsageHistorySchema,
  OrgMemberListResponseSchema,
  PaginatedResponseStackV1Schema,
  PostAccessPoliciesRequestAttributesSchema,
  PostAccessPoliciesRequestConditionsSchema,
  PostAccessPoliciesRequestRealmsInnerSchema,
  PostInstancesRequestSchema,
  RenewMarketplaceLicenseRequestSchema,
  ServiceAccountDTOSchema,
  ServiceAccountProfileDTOSchema,
  ServiceAccountSearchResponseSchema,
  StackCheckReadinessV1Schema,
  StackCheckRequestV1Schema,
  StackCheckV1Schema,
  StackConnectionsV1Schema,
  StackCreateRequestV1Schema,
  StackV1Schema,
  TokenDTOSchema,
} from './components'

export const contract = {
  getInstances: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        hosted: z.stringbool().exactOptional(),
        id: z.string().exactOptional(),
        idIn: z.string().exactOptional(),
        idMin: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(GetInstances200ResponseSchema),
  postInstances: oc
    .route({
      method: 'POST',
      path: '/instances',
      tags: ['instances'],
      summary: 'Create a new instance',
    })
    .input(PostInstancesRequestSchema)
    .output(FormattedApiInstanceSchema),
  getInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/instances/{instanceId}',
      tags: ['instances'],
      summary: 'Gets an instance',
    })
    .input(z.object({ instanceId: z.string(), config: z.stringbool().exactOptional() }))
    .output(FormattedApiInstanceSchema),
  postInstancesInstanceId: oc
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
    .output(FormattedApiInstanceSchema),
  deleteInstancesInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/instances/{instanceId}',
      tags: ['instances'],
      summary: 'Deletes an instance',
    })
    .input(z.object({ instanceId: z.string() }))
    .output(FormattedApiInstanceSchema),
  getInstancesInstanceIdPlugins: oc
    .route({ method: 'GET', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
    .input(
      z.object({
        instanceId: z.string(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        orderBy: z.enum(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']).exactOptional(),
      }),
    )
    .output(GetInstancePlugins200ResponseSchema),
  postInstancesInstanceIdPlugins: oc
    .route({ method: 'POST', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
    .input(
      z.object({
        instanceId: z.string(),
        noRestart: z.boolean().exactOptional(),
        plugin: z.string(),
        version: z.string().exactOptional(),
      }),
    )
    .output(FormattedApiInstancePluginSchema),
  getInstancesInstanceIdPluginsPluginSlugOrId: oc
    .route({
      method: 'GET',
      path: '/instances/{instanceId}/plugins/{pluginSlugOrId}',
      tags: ['instances'],
    })
    .input(z.object({ instanceId: z.string(), pluginSlugOrId: z.string() }))
    .output(FormattedApiInstancePluginSchema),
  postInstancesInstanceIdPluginsPluginSlugOrId: oc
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
    .output(FormattedApiInstancePluginSchema),
  deleteInstancesInstanceIdPluginsPluginSlugOrId: oc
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
    .output(FormattedApiInstancePluginSchema),
  getInstancesInstanceIdReadiness: oc
    .route({
      method: 'GET',
      path: '/instances/{instanceId}/readiness',
      tags: ['instances'],
      summary: "Gets an instance's readiness status",
    })
    .input(z.object({ instanceId: z.string() }))
    .output(FormattedApiInstanceReadinessSchema),
  getOrgStackRegions: oc
    .route({ method: 'GET', path: '/org-stack-regions', tags: ['org-stack-regions'] })
    .input(
      z.object({
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        regionSlugOrId: z.string().exactOptional(),
      }),
    )
    .output(GetOrgStackRegions200ResponseSchema),
  getOrgsOrgSlugOrIdBilledUsage: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgSlugOrId}/billed-usage',
      tags: ['orgs'],
      summary: "Retrieve an org's billed usage for a specific month",
    })
    .input(
      z.object({
        orgSlugOrId: z.string(),
        month: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.literal('csv').exactOptional(),
      }),
    )
    .output(GetOrgBilledUsage200ResponseSchema),
  getOrgsOrgSlugOrIdBilledUsageHistory: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgSlugOrId}/billed-usage-history',
      tags: ['orgs'],
      summary: "Retrieve an org's billed usage items for the last 12 months",
    })
    .input(z.object({ orgSlugOrId: z.string() }))
    .output(OrgBilledUsageHistorySchema),
  getOrgsOrgSlugInstances: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgSlug}/instances',
      tags: ['orgs'],
      summary: 'Get the list of instances belonging to the org',
    })
    .input(
      z.object({
        orgSlug: z.string(),
        cluster: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        idIn: z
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
        name: z.string().exactOptional(),
        nameIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        planIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        planNot: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        url: z.string().exactOptional(),
        urlIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(GetInstances200ResponseSchema),
  getOrgsSlugOrId: oc
    .route({ method: 'GET', path: '/orgs/{slugOrId}', tags: ['orgs'] })
    .input(z.object({ slugOrId: z.string() }))
    .output(FormattedApiOrgPublicSchema),
  getOrgsSlugOrIdCheckVisibility: oc
    .route({
      method: 'GET',
      path: '/orgs/{slugOrId}/check-visibility',
      tags: ['orgs'],
      description: 'Check visibility of the org',
    })
    .input(z.object({ slugOrId: z.string() })),
  getOrgsSlugOrIdMembers: oc
    .route({ method: 'GET', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
    .input(
      z.object({
        slugOrId: z.string(),
        billing: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        privacyIn: z.string().exactOptional(),
      }),
    )
    .output(OrgMemberListResponseSchema),
  postOrgsSlugOrIdMembers: oc
    .route({ method: 'POST', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
    .input(
      z.object({
        slugOrId: z.string(),
        billing: z.int().exactOptional(),
        privacy: z.string().exactOptional(),
        role: z.string().exactOptional(),
        security: z.int().exactOptional(),
        username: z.string(),
      }),
    )
    .output(FormattedOrgMembershipSchema),
  getOrgsSlugOrIdMembersUsernameOrId: oc
    .route({ method: 'GET', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
    .input(z.object({ slugOrId: z.string(), usernameOrId: z.string() }))
    .output(FormattedOrgMembershipSchema),
  postOrgsSlugOrIdMembersUsernameOrId: oc
    .route({ method: 'POST', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
    .input(
      z.object({
        slugOrId: z.string(),
        usernameOrId: z.string(),
        billing: z.int().exactOptional(),
        defaultOrg: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        role: z.string().exactOptional(),
        security: z.int().exactOptional(),
      }),
    )
    .output(FormattedOrgMembershipSchema),
  deleteOrgsSlugOrIdMembersUsernameOrId: oc
    .route({ method: 'DELETE', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
    .input(z.object({ slugOrId: z.string(), usernameOrId: z.string() })),
  getOrgsSlugOrIdSettings: oc
    .route({
      method: 'GET',
      path: '/orgs/{slugOrId}/settings',
      tags: ['orgs'],
      summary: 'Get org settings',
    })
    .input(z.object({ slugOrId: z.string() }))
    .output(FormattedApiOrgSettingsSchema),
  postOrgsSlugOrIdSettings: oc
    .route({
      method: 'POST',
      path: '/orgs/{slugOrId}/settings',
      tags: ['orgs'],
      summary: 'Update org settings',
    })
    .input(
      z.object({
        slugOrId: z.string(),
        aiDataSharingOptOut: z.boolean().nullable().exactOptional(),
        allowedInviteDomains: z.string().nullable().exactOptional(),
        disableTokenExpirationEmails: z.boolean().nullable().exactOptional(),
        maxTokenExpirationDays: z.int().nullable().exactOptional(),
        mfaAdminRecoveryOnly: z.boolean().nullable().exactOptional(),
        mfaRequired: z.boolean().nullable().exactOptional(),
      }),
    )
    .output(FormattedApiOrgSettingsSchema),
  postPluginsMarketplaceLicensesRenew: oc
    .route({
      method: 'POST',
      path: '/plugins-marketplace/licenses/renew',
      tags: ['plugins-marketplace'],
      summary: 'Renew a marketplace license token.',
    })
    .input(RenewMarketplaceLicenseRequestSchema)
    .output(MarketplaceLicenseRenewalResponseSchema),
  getPluginsSlug: oc
    .route({
      method: 'GET',
      path: '/plugins/{slug}',
      tags: ['plugins'],
      summary: 'Fetches a plugin by slug or id',
    })
    .input(z.object({ slug: z.string(), version: z.string().exactOptional() }))
    .output(FormattedApiPluginSchema),
  getStackRegions: oc
    .route({ method: 'GET', path: '/stack-regions', tags: ['stack-regions'] })
    .input(
      z.object({
        countryCode: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        idIn: z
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
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orderBy: z.enum(['id', 'createdAt', 'updatedAt', 'sortOrder']).exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
        providerRegion: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(GetStackRegions200ResponseSchema),
  getStackRegionsClosest: oc
    .route({ method: 'GET', path: '/stack-regions/closest', tags: ['stack-regions'] })
    .input(
      z.object({
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
      }),
    )
    .output(FormattedApiStackRegionSchema),
  getV1Accesspolicies: oc
    .route({
      method: 'GET',
      path: '/v1/accesspolicies',
      tags: ['accesspolicies'],
      summary: 'Get a list of access policies',
    })
    .input(
      z.object({
        region: z.string(),
        name: z.string().exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageCursor: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        realmIdentifier: z.string().exactOptional(),
        realmType: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(GetAccessPolicies200ResponseSchema),
  postV1Accesspolicies: oc
    .route({
      method: 'POST',
      path: '/v1/accesspolicies',
      tags: ['accesspolicies'],
      summary: 'Create a new access policy',
    })
    .input(
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        attributes: PostAccessPoliciesRequestAttributesSchema.exactOptional(),
        conditions: PostAccessPoliciesRequestConditionsSchema.exactOptional(),
        displayName: z.string().exactOptional(),
        name: z.string(),
        realms: z.array(PostAccessPoliciesRequestRealmsInnerSchema),
        scopes: z.array(z.string()),
      }),
    )
    .output(AuthAccessPolicySchema),
  getV1AccesspoliciesConfig: oc
    .route({
      method: 'GET',
      path: '/v1/accesspolicies/config',
      tags: ['accesspolicies'],
      summary: 'Get details about the Cloud Access Policy API',
    })
    .input(
      z.object({
        region: z.string(),
        includeOrgMetadata: z.stringbool().exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(AccessPoliciesConfigSchema),
  getV1AccesspoliciesId: oc
    .route({
      method: 'GET',
      path: '/v1/accesspolicies/{id}',
      tags: ['accesspolicies'],
      summary: 'Get an access policy',
    })
    .input(
      z.object({
        id: z.string(),
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(AuthAccessPolicySchema),
  postV1AccesspoliciesId: oc
    .route({
      method: 'POST',
      path: '/v1/accesspolicies/{id}',
      tags: ['accesspolicies'],
      summary: 'Update an access policy',
    })
    .input(
      z.object({
        id: z.string(),
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        attributes: PostAccessPoliciesRequestAttributesSchema.exactOptional(),
        conditions: PostAccessPoliciesRequestConditionsSchema.exactOptional(),
        displayName: z.string().exactOptional(),
        realms: z.array(PostAccessPoliciesRequestRealmsInnerSchema).exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(AuthAccessPolicySchema),
  deleteV1AccesspoliciesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accesspolicies/{id}',
      tags: ['accesspolicies'],
      summary: 'Delete an access policy',
    })
    .input(
      z.object({
        id: z.string(),
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getV1Tokens: oc
    .route({ method: 'GET', path: '/v1/tokens', tags: ['tokens'], summary: 'Get a list of tokens' })
    .input(
      z.object({
        region: z.string(),
        accessPolicyId: z.string().exactOptional(),
        accessPolicyIds: z.string().exactOptional(),
        accessPolicyName: z.string().exactOptional(),
        accessPolicyRealmIdentifier: z.string().exactOptional(),
        accessPolicyRealmType: z.string().exactOptional(),
        accessPolicyStatus: z.string().exactOptional(),
        expiresAfter: z.string().exactOptional(),
        expiresBefore: z.string().exactOptional(),
        includeExpired: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageCursor: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(AccessPolicyListResponseSchema),
  postV1Tokens: oc
    .route({ method: 'POST', path: '/v1/tokens', tags: ['tokens'], summary: 'Create a new token' })
    .input(
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        accessPolicyId: z.string(),
        displayName: z.string().exactOptional(),
        expiresAt: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string(),
      }),
    )
    .output(AuthTokenWithSecretSchema),
  getV1TokensId: oc
    .route({
      method: 'GET',
      path: '/v1/tokens/{id}',
      tags: ['tokens'],
      summary: 'Get info for a specific token',
    })
    .input(
      z.object({
        id: z.string(),
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(AuthTokenSchema),
  postV1TokensId: oc
    .route({ method: 'POST', path: '/v1/tokens/{id}', tags: ['tokens'], summary: 'Update a token' })
    .input(
      z.object({
        id: z.string(),
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        displayName: z.string().exactOptional(),
        expiresAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(AuthTokenSchema),
  deleteV1TokensId: oc
    .route({
      method: 'DELETE',
      path: '/v1/tokens/{id}',
      tags: ['tokens'],
      summary: 'Delete a token',
    })
    .input(
      z.object({
        id: z.string(),
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getInstancesInstanceIdConnections: oc
    .route({
      method: 'GET',
      path: '/instances/{instanceId}/connections',
      tags: ['stacks'],
      summary:
        "Gets an instance's connectivity information (InfluxDB, OTEL, AWS private link, etc.)",
      deprecated: true,
    })
    .input(z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }))
    .output(FormattedApiInstanceConnectionsSchema),
  getV1Stacks: oc
    .route({ method: 'GET', path: '/v1/stacks', tags: ['stacks'] })
    .input(
      z.object({
        org: z.string().meta({ description: 'slug of the org to restrict the search to' }),
        page: z.coerce
          .bigint()
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'page to retrieve' }),
        pageSize: z.coerce
          .bigint()
          .pipe(z.int64())
          .default(10n)
          .meta({ description: 'page size to retrieve' }),
      }),
    )
    .output(PaginatedResponseStackV1Schema),
  postV1Stacks: oc
    .route({ method: 'POST', path: '/v1/stacks', tags: ['stacks'] })
    .input(StackCreateRequestV1Schema)
    .output(StackV1Schema),
  postV1StacksCheckUrl: oc
    .route({ method: 'POST', path: '/v1/stacks/checkUrl', tags: ['stacks'] })
    .input(StackCheckRequestV1Schema)
    .output(StackCheckV1Schema),
  getV1StacksIdOrSlug: oc
    .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
    .input(z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to get' }) }))
    .output(StackV1Schema),
  postV1StacksIdOrSlug: oc
    .route({ method: 'POST', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
    .input(
      z.object({
        idOrSlug: z.string().meta({ description: 'id of the stack to update' }),
        deleteProtection: z
          .boolean()
          .nullable()
          .meta({ description: 'protection active or not for the stack' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'description of the stack' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'labels to add to the stack' })
          .exactOptional(),
        name: z.string().nullable().meta({ description: 'of the stack' }).exactOptional(),
        slug: z.string().nullable().meta({ description: 'slug of the stack' }).exactOptional(),
        url: z.string().nullable().meta({ description: 'url for the stack' }).exactOptional(),
      }),
    )
    .output(StackV1Schema),
  deleteV1StacksIdOrSlug: oc
    .route({ method: 'DELETE', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
    .input(z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to delete' }) }))
    .output(StackV1Schema),
  getV1StacksIdOrSlugConnections: oc
    .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/connections', tags: ['stacks'] })
    .input(z.object({ idOrSlug: z.string().meta({ description: 'id or slug of the stack' }) }))
    .output(StackConnectionsV1Schema),
  getV1StacksIdOrSlugReadiness: oc
    .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/readiness', tags: ['stacks'] })
    .input(
      z.object({
        idOrSlug: z.string().meta({ description: 'id of the stack to check readiness' }),
      }),
    )
    .output(StackCheckReadinessV1Schema),
  postInstancesInstanceIdApiServiceaccounts: oc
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
    .output(ServiceAccountDTOSchema),
  getInstancesInstanceIdApiServiceaccountsSearch: oc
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
    .output(ServiceAccountSearchResponseSchema),
  getInstancesInstanceIdApiServiceaccountsServiceAccountId: oc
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
    .output(ServiceAccountProfileDTOSchema),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountId: oc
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
    ),
  getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: oc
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
    .output(z.array(TokenDTOSchema)),
  postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: oc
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
    .output(NewApiKeyResultSchema),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId: oc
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
    ),
  getInstancesInstanceIdUsers: oc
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
            description:
              'only return users seen in the last month, ignored when activeSince is set',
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
    .output(InstanceUsersResponseSchema),
}
