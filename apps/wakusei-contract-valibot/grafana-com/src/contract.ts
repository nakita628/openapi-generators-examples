import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(FormattedApiInstanceSchema),
  postInstancesInstanceId: oc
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
    .output(FormattedApiInstanceSchema),
  deleteInstancesInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/instances/{instanceId}',
      tags: ['instances'],
      summary: 'Deletes an instance',
    })
    .input(v.object({ instanceId: v.string() }))
    .output(FormattedApiInstanceSchema),
  getInstancesInstanceIdPlugins: oc
    .route({ method: 'GET', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
    .input(
      v.object({
        instanceId: v.string(),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        orderBy: v.optional(v.picklist(['instanceId', 'pluginId', 'pluginSlug', 'pluginName'])),
      }),
    )
    .output(GetInstancePlugins200ResponseSchema),
  postInstancesInstanceIdPlugins: oc
    .route({ method: 'POST', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
    .input(
      v.object({
        instanceId: v.string(),
        noRestart: v.optional(v.boolean()),
        plugin: v.string(),
        version: v.optional(v.string()),
      }),
    )
    .output(FormattedApiInstancePluginSchema),
  getInstancesInstanceIdPluginsPluginSlugOrId: oc
    .route({
      method: 'GET',
      path: '/instances/{instanceId}/plugins/{pluginSlugOrId}',
      tags: ['instances'],
    })
    .input(v.object({ instanceId: v.string(), pluginSlugOrId: v.string() }))
    .output(FormattedApiInstancePluginSchema),
  postInstancesInstanceIdPluginsPluginSlugOrId: oc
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
    .output(FormattedApiInstancePluginSchema),
  deleteInstancesInstanceIdPluginsPluginSlugOrId: oc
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
    .output(FormattedApiInstancePluginSchema),
  getInstancesInstanceIdReadiness: oc
    .route({
      method: 'GET',
      path: '/instances/{instanceId}/readiness',
      tags: ['instances'],
      summary: "Gets an instance's readiness status",
    })
    .input(v.object({ instanceId: v.string() }))
    .output(FormattedApiInstanceReadinessSchema),
  getOrgStackRegions: oc
    .route({ method: 'GET', path: '/org-stack-regions', tags: ['org-stack-regions'] })
    .input(
      v.object({
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        regionSlugOrId: v.optional(v.string()),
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
      v.object({
        orgSlugOrId: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.literal('csv')),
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
    .input(v.object({ orgSlugOrId: v.string() }))
    .output(OrgBilledUsageHistorySchema),
  getOrgsOrgSlugInstances: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgSlug}/instances',
      tags: ['orgs'],
      summary: 'Get the list of instances belonging to the org',
    })
    .input(
      v.object({
        orgSlug: v.string(),
        cluster: v.optional(v.string()),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        idIn: v.optional(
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
        name: v.optional(v.string()),
        nameIn: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
        planIn: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        planNot: v.optional(v.string()),
        slug: v.optional(v.string()),
        slugIn: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        url: v.optional(v.string()),
        urlIn: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(GetInstances200ResponseSchema),
  getOrgsSlugOrId: oc
    .route({ method: 'GET', path: '/orgs/{slugOrId}', tags: ['orgs'] })
    .input(v.object({ slugOrId: v.string() }))
    .output(FormattedApiOrgPublicSchema),
  getOrgsSlugOrIdCheckVisibility: oc
    .route({
      method: 'GET',
      path: '/orgs/{slugOrId}/check-visibility',
      tags: ['orgs'],
      description: 'Check visibility of the org',
    })
    .input(v.object({ slugOrId: v.string() })),
  getOrgsSlugOrIdMembers: oc
    .route({ method: 'GET', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
    .input(
      v.object({
        slugOrId: v.string(),
        billing: v.optional(v.string()),
        direction: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        privacy: v.optional(v.string()),
        privacyIn: v.optional(v.string()),
      }),
    )
    .output(OrgMemberListResponseSchema),
  postOrgsSlugOrIdMembers: oc
    .route({ method: 'POST', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
    .input(
      v.object({
        slugOrId: v.string(),
        billing: v.optional(v.pipe(v.number(), v.integer())),
        privacy: v.optional(v.string()),
        role: v.optional(v.string()),
        security: v.optional(v.pipe(v.number(), v.integer())),
        username: v.string(),
      }),
    )
    .output(FormattedOrgMembershipSchema),
  getOrgsSlugOrIdMembersUsernameOrId: oc
    .route({ method: 'GET', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
    .input(v.object({ slugOrId: v.string(), usernameOrId: v.string() }))
    .output(FormattedOrgMembershipSchema),
  postOrgsSlugOrIdMembersUsernameOrId: oc
    .route({ method: 'POST', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
    .input(
      v.object({
        slugOrId: v.string(),
        usernameOrId: v.string(),
        billing: v.optional(v.pipe(v.number(), v.integer())),
        defaultOrg: v.optional(v.string()),
        privacy: v.optional(v.string()),
        role: v.optional(v.string()),
        security: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(FormattedOrgMembershipSchema),
  deleteOrgsSlugOrIdMembersUsernameOrId: oc
    .route({ method: 'DELETE', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
    .input(v.object({ slugOrId: v.string(), usernameOrId: v.string() })),
  getOrgsSlugOrIdSettings: oc
    .route({
      method: 'GET',
      path: '/orgs/{slugOrId}/settings',
      tags: ['orgs'],
      summary: 'Get org settings',
    })
    .input(v.object({ slugOrId: v.string() }))
    .output(FormattedApiOrgSettingsSchema),
  postOrgsSlugOrIdSettings: oc
    .route({
      method: 'POST',
      path: '/orgs/{slugOrId}/settings',
      tags: ['orgs'],
      summary: 'Update org settings',
    })
    .input(
      v.object({
        slugOrId: v.string(),
        aiDataSharingOptOut: v.optional(v.nullable(v.boolean())),
        allowedInviteDomains: v.optional(v.nullable(v.string())),
        disableTokenExpirationEmails: v.optional(v.nullable(v.boolean())),
        maxTokenExpirationDays: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        mfaAdminRecoveryOnly: v.optional(v.nullable(v.boolean())),
        mfaRequired: v.optional(v.nullable(v.boolean())),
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
    .input(v.object({ slug: v.string(), version: v.optional(v.string()) }))
    .output(FormattedApiPluginSchema),
  getStackRegions: oc
    .route({ method: 'GET', path: '/stack-regions', tags: ['stack-regions'] })
    .input(
      v.object({
        countryCode: v.optional(v.string()),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        idIn: v.optional(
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
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        orderBy: v.optional(v.picklist(['id', 'createdAt', 'updatedAt', 'sortOrder'])),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        provider: v.optional(v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal'])),
        providerRegion: v.optional(v.string()),
        slug: v.optional(v.string()),
        slugIn: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(GetStackRegions200ResponseSchema),
  getStackRegionsClosest: oc
    .route({ method: 'GET', path: '/stack-regions/closest', tags: ['stack-regions'] })
    .input(
      v.object({
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        provider: v.optional(v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal'])),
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
      v.object({
        region: v.string(),
        name: v.optional(v.string()),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageCursor: v.optional(v.string()),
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
        realmIdentifier: v.optional(v.string()),
        realmType: v.optional(v.string()),
        status: v.optional(v.string()),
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
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        attributes: v.optional(PostAccessPoliciesRequestAttributesSchema),
        conditions: v.optional(PostAccessPoliciesRequestConditionsSchema),
        displayName: v.optional(v.string()),
        name: v.string(),
        realms: v.array(PostAccessPoliciesRequestRealmsInnerSchema),
        scopes: v.array(v.string()),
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
      v.object({
        region: v.string(),
        includeOrgMetadata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        attributes: v.optional(PostAccessPoliciesRequestAttributesSchema),
        conditions: v.optional(PostAccessPoliciesRequestConditionsSchema),
        displayName: v.optional(v.string()),
        realms: v.optional(v.array(PostAccessPoliciesRequestRealmsInnerSchema)),
        scopes: v.optional(v.array(v.string())),
        status: v.optional(v.string()),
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
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getV1Tokens: oc
    .route({ method: 'GET', path: '/v1/tokens', tags: ['tokens'], summary: 'Get a list of tokens' })
    .input(
      v.object({
        region: v.string(),
        accessPolicyId: v.optional(v.string()),
        accessPolicyIds: v.optional(v.string()),
        accessPolicyName: v.optional(v.string()),
        accessPolicyRealmIdentifier: v.optional(v.string()),
        accessPolicyRealmType: v.optional(v.string()),
        accessPolicyStatus: v.optional(v.string()),
        expiresAfter: v.optional(v.string()),
        expiresBefore: v.optional(v.string()),
        includeExpired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.optional(v.string()),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageCursor: v.optional(v.string()),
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
      }),
    )
    .output(AccessPolicyListResponseSchema),
  postV1Tokens: oc
    .route({ method: 'POST', path: '/v1/tokens', tags: ['tokens'], summary: 'Create a new token' })
    .input(
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        accessPolicyId: v.string(),
        displayName: v.optional(v.string()),
        expiresAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        name: v.string(),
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
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(AuthTokenSchema),
  postV1TokensId: oc
    .route({ method: 'POST', path: '/v1/tokens/{id}', tags: ['tokens'], summary: 'Update a token' })
    .input(
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        displayName: v.optional(v.string()),
        expiresAt: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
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
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.object({})),
  getInstancesInstanceIdConnections: oc
    .route({
      method: 'GET',
      path: '/instances/{instanceId}/connections',
      tags: ['stacks'],
      summary:
        "Gets an instance's connectivity information (InfluxDB, OTEL, AWS private link, etc.)",
      deprecated: true,
    })
    .input(
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    )
    .output(FormattedApiInstanceConnectionsSchema),
  getV1Stacks: oc
    .route({ method: 'GET', path: '/v1/stacks', tags: ['stacks'] })
    .input(
      v.object({
        org: v.pipe(v.string(), v.description('slug of the org to restrict the search to')),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
          v.description('page to retrieve'),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
          v.description('page size to retrieve'),
        ),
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
    .input(v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to get')) }))
    .output(StackV1Schema),
  postV1StacksIdOrSlug: oc
    .route({ method: 'POST', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
    .input(
      v.object({
        idOrSlug: v.pipe(v.string(), v.description('id of the stack to update')),
        deleteProtection: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('protection active or not for the stack')),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('description of the stack')),
        ),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('labels to add to the stack')),
        ),
        name: v.optional(v.pipe(v.nullable(v.string()), v.description('of the stack'))),
        slug: v.optional(v.pipe(v.nullable(v.string()), v.description('slug of the stack'))),
        url: v.optional(v.pipe(v.nullable(v.string()), v.description('url for the stack'))),
      }),
    )
    .output(StackV1Schema),
  deleteV1StacksIdOrSlug: oc
    .route({ method: 'DELETE', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
    .input(v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to delete')) }))
    .output(StackV1Schema),
  getV1StacksIdOrSlugConnections: oc
    .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/connections', tags: ['stacks'] })
    .input(v.object({ idOrSlug: v.pipe(v.string(), v.description('id or slug of the stack')) }))
    .output(StackConnectionsV1Schema),
  getV1StacksIdOrSlugReadiness: oc
    .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/readiness', tags: ['stacks'] })
    .input(
      v.object({
        idOrSlug: v.pipe(v.string(), v.description('id of the stack to check readiness')),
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
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        isDisabled: v.optional(CreateServiceAccountBodyIsDisabledSchema),
        name: v.pipe(v.string(), v.description('service account name')),
        role: v.pipe(v.string(), v.description("the service account's role")),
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
    .output(ServiceAccountSearchResponseSchema),
  getInstancesInstanceIdApiServiceaccountsServiceAccountId: oc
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
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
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
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    )
    .output(v.array(TokenDTOSchema)),
  postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: oc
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
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
        tokenId: v.pipe(v.string(), v.description('id of the service account token')),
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
    .output(InstanceUsersResponseSchema),
}
