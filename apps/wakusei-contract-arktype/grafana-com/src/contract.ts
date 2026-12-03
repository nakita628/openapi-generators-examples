import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        instanceId: type('string'),
        'config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(FormattedApiInstanceSchema),
  deleteInstancesInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/instances/{instanceId}',
      tags: ['instances'],
      summary: 'Deletes an instance',
    })
    .input(type({ instanceId: type('string') }))
    .output(FormattedApiInstanceSchema),
  getInstancesInstanceIdPlugins: oc
    .route({ method: 'GET', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
    .input(
      type({
        instanceId: type('string'),
        'direction?': type("'asc' | 'desc'"),
        'orderBy?': type("'instanceId' | 'pluginId' | 'pluginSlug' | 'pluginName'"),
      }),
    )
    .output(GetInstancePlugins200ResponseSchema),
  postInstancesInstanceIdPlugins: oc
    .route({ method: 'POST', path: '/instances/{instanceId}/plugins', tags: ['instances'] })
    .input(
      type({
        instanceId: type('string'),
        'noRestart?': type('boolean'),
        plugin: type('string'),
        'version?': type('string'),
      }),
    )
    .output(FormattedApiInstancePluginSchema),
  getInstancesInstanceIdPluginsPluginSlugOrId: oc
    .route({
      method: 'GET',
      path: '/instances/{instanceId}/plugins/{pluginSlugOrId}',
      tags: ['instances'],
    })
    .input(type({ instanceId: type('string'), pluginSlugOrId: type('string') }))
    .output(FormattedApiInstancePluginSchema),
  postInstancesInstanceIdPluginsPluginSlugOrId: oc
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
    .output(FormattedApiInstancePluginSchema),
  deleteInstancesInstanceIdPluginsPluginSlugOrId: oc
    .route({
      method: 'DELETE',
      path: '/instances/{instanceId}/plugins/{pluginSlugOrId}',
      tags: ['instances'],
    })
    .input(
      type({
        instanceId: type('string'),
        pluginSlugOrId: type('string'),
        'noRestart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ instanceId: type('string') }))
    .output(FormattedApiInstanceReadinessSchema),
  getOrgStackRegions: oc
    .route({ method: 'GET', path: '/org-stack-regions', tags: ['org-stack-regions'] })
    .input(
      type({
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'regionSlugOrId?': type('string'),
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
      type({
        orgSlugOrId: type('string'),
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'csv'"),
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
    .input(type({ orgSlugOrId: type('string') }))
    .output(OrgBilledUsageHistorySchema),
  getOrgsOrgSlugInstances: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgSlug}/instances',
      tags: ['orgs'],
      summary: 'Get the list of instances belonging to the org',
    })
    .input(
      type({
        orgSlug: type('string'),
        'cluster?': type('string'),
        'direction?': type("'asc' | 'desc'"),
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'idIn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'name?': type('string'),
        'nameIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orderBy?': type(
          "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
        ),
        'plan?': type(
          "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
        ),
        'planIn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
          ).array(),
        ),
        'planNot?': type('string'),
        'slug?': type('string'),
        'slugIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'url?': type('string'),
        'urlIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(GetInstances200ResponseSchema),
  getOrgsSlugOrId: oc
    .route({ method: 'GET', path: '/orgs/{slugOrId}', tags: ['orgs'] })
    .input(type({ slugOrId: type('string') }))
    .output(FormattedApiOrgPublicSchema),
  getOrgsSlugOrIdCheckVisibility: oc
    .route({
      method: 'GET',
      path: '/orgs/{slugOrId}/check-visibility',
      tags: ['orgs'],
      description: 'Check visibility of the org',
    })
    .input(type({ slugOrId: type('string') })),
  getOrgsSlugOrIdMembers: oc
    .route({ method: 'GET', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
    .input(
      type({
        slugOrId: type('string'),
        'billing?': type('string'),
        'direction?': type('string'),
        'orderBy?': type('string'),
        'privacy?': type('string'),
        'privacyIn?': type('string'),
      }),
    )
    .output(OrgMemberListResponseSchema),
  postOrgsSlugOrIdMembers: oc
    .route({ method: 'POST', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
    .input(
      type({
        slugOrId: type('string'),
        'billing?': type('number.integer'),
        'privacy?': type('string'),
        'role?': type('string'),
        'security?': type('number.integer'),
        username: type('string'),
      }),
    )
    .output(FormattedOrgMembershipSchema),
  getOrgsSlugOrIdMembersUsernameOrId: oc
    .route({ method: 'GET', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
    .input(type({ slugOrId: type('string'), usernameOrId: type('string') }))
    .output(FormattedOrgMembershipSchema),
  postOrgsSlugOrIdMembersUsernameOrId: oc
    .route({ method: 'POST', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
    .input(
      type({
        slugOrId: type('string'),
        usernameOrId: type('string'),
        'billing?': type('number.integer'),
        'defaultOrg?': type('string'),
        'privacy?': type('string'),
        'role?': type('string'),
        'security?': type('number.integer'),
      }),
    )
    .output(FormattedOrgMembershipSchema),
  deleteOrgsSlugOrIdMembersUsernameOrId: oc
    .route({ method: 'DELETE', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
    .input(type({ slugOrId: type('string'), usernameOrId: type('string') })),
  getOrgsSlugOrIdSettings: oc
    .route({
      method: 'GET',
      path: '/orgs/{slugOrId}/settings',
      tags: ['orgs'],
      summary: 'Get org settings',
    })
    .input(type({ slugOrId: type('string') }))
    .output(FormattedApiOrgSettingsSchema),
  postOrgsSlugOrIdSettings: oc
    .route({
      method: 'POST',
      path: '/orgs/{slugOrId}/settings',
      tags: ['orgs'],
      summary: 'Update org settings',
    })
    .input(
      type({
        slugOrId: type('string'),
        'aiDataSharingOptOut?': type('boolean | null'),
        'allowedInviteDomains?': type('string | null'),
        'disableTokenExpirationEmails?': type('boolean | null'),
        'maxTokenExpirationDays?': type('number.integer | null'),
        'mfaAdminRecoveryOnly?': type('boolean | null'),
        'mfaRequired?': type('boolean | null'),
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
    .input(type({ slug: type('string'), 'version?': type('string') }))
    .output(FormattedApiPluginSchema),
  getStackRegions: oc
    .route({ method: 'GET', path: '/stack-regions', tags: ['stack-regions'] })
    .input(
      type({
        'countryCode?': type('string'),
        'direction?': type("'asc' | 'desc'"),
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'idIn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'labels?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orderBy?': type("'id' | 'createdAt' | 'updatedAt' | 'sortOrder'"),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type("'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'"),
        'providerRegion?': type('string'),
        'slug?': type('string'),
        'slugIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(GetStackRegions200ResponseSchema),
  getStackRegionsClosest: oc
    .route({ method: 'GET', path: '/stack-regions/closest', tags: ['stack-regions'] })
    .input(
      type({
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type("'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'"),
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
      type({
        region: type('string'),
        'name?': type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageCursor?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'realmIdentifier?': type('string'),
        'realmType?': type('string'),
        'status?': type('string'),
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
      type({
        region: type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attributes?': PostAccessPoliciesRequestAttributesSchema,
        'conditions?': PostAccessPoliciesRequestConditionsSchema,
        'displayName?': type('string'),
        name: type('string'),
        realms: type(PostAccessPoliciesRequestRealmsInnerSchema).array(),
        scopes: type('string[]'),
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
      type({
        region: type('string'),
        'includeOrgMetadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string'),
        region: type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string'),
        region: type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attributes?': PostAccessPoliciesRequestAttributesSchema,
        'conditions?': PostAccessPoliciesRequestConditionsSchema,
        'displayName?': type('string'),
        'realms?': type(PostAccessPoliciesRequestRealmsInnerSchema).array(),
        'scopes?': type('string[]'),
        'status?': type('string'),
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
      type({
        id: type('string'),
        region: type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getV1Tokens: oc
    .route({ method: 'GET', path: '/v1/tokens', tags: ['tokens'], summary: 'Get a list of tokens' })
    .input(
      type({
        region: type('string'),
        'accessPolicyId?': type('string'),
        'accessPolicyIds?': type('string'),
        'accessPolicyName?': type('string'),
        'accessPolicyRealmIdentifier?': type('string'),
        'accessPolicyRealmType?': type('string'),
        'accessPolicyStatus?': type('string'),
        'expiresAfter?': type('string'),
        'expiresBefore?': type('string'),
        'includeExpired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageCursor?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AccessPolicyListResponseSchema),
  postV1Tokens: oc
    .route({ method: 'POST', path: '/v1/tokens', tags: ['tokens'], summary: 'Create a new token' })
    .input(
      type({
        region: type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        accessPolicyId: type('string'),
        'displayName?': type('string'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string'),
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
      type({
        id: type('string'),
        region: type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AuthTokenSchema),
  postV1TokensId: oc
    .route({ method: 'POST', path: '/v1/tokens/{id}', tags: ['tokens'], summary: 'Update a token' })
    .input(
      type({
        id: type('string'),
        region: type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'displayName?': type('string'),
        'expiresAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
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
      type({
        id: type('string'),
        region: type('string'),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({})),
  getInstancesInstanceIdConnections: oc
    .route({
      method: 'GET',
      path: '/instances/{instanceId}/connections',
      tags: ['stacks'],
      summary:
        "Gets an instance's connectivity information (InfluxDB, OTEL, AWS private link, etc.)",
      deprecated: true,
    })
    .input(type({ instanceId: type('string').describe('id or slug of the instance') }))
    .output(FormattedApiInstanceConnectionsSchema),
  getV1Stacks: oc
    .route({ method: 'GET', path: '/v1/stacks', tags: ['stacks'] })
    .input(
      type({
        org: type('string').describe('slug of the org to restrict the search to'),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page to retrieve'),
        pageSize: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page size to retrieve'),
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
    .input(type({ idOrSlug: type('string').describe('id of the stack to get') }))
    .output(StackV1Schema),
  postV1StacksIdOrSlug: oc
    .route({ method: 'POST', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
    .input(
      type({
        idOrSlug: type('string').describe('id of the stack to update'),
        'deleteProtection?': type('boolean | null').describe(
          'protection active or not for the stack',
        ),
        'description?': type('string | null').describe('description of the stack'),
        'labels?': type({ '[string]': 'string' }).describe('labels to add to the stack'),
        'name?': type('string | null').describe('of the stack'),
        'slug?': type('string | null').describe('slug of the stack'),
        'url?': type('string | null').describe('url for the stack'),
      }),
    )
    .output(StackV1Schema),
  deleteV1StacksIdOrSlug: oc
    .route({ method: 'DELETE', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
    .input(type({ idOrSlug: type('string').describe('id of the stack to delete') }))
    .output(StackV1Schema),
  getV1StacksIdOrSlugConnections: oc
    .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/connections', tags: ['stacks'] })
    .input(type({ idOrSlug: type('string').describe('id or slug of the stack') }))
    .output(StackConnectionsV1Schema),
  getV1StacksIdOrSlugReadiness: oc
    .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/readiness', tags: ['stacks'] })
    .input(type({ idOrSlug: type('string').describe('id of the stack to check readiness') }))
    .output(StackCheckReadinessV1Schema),
  postInstancesInstanceIdApiServiceaccounts: oc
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
    .output(ServiceAccountDTOSchema),
  getInstancesInstanceIdApiServiceaccountsSearch: oc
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
    .output(ServiceAccountSearchResponseSchema),
  getInstancesInstanceIdApiServiceaccountsServiceAccountId: oc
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
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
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
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    )
    .output(type(TokenDTOSchema).array()),
  postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: oc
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
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
        tokenId: type('string').describe('id of the service account token'),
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
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        'active?': type('string').describe(
          'only return users seen in the last month, ignored when activeSince is set',
        ),
        'activeSince?': type('string').describe('only return users seen since this timestamp'),
        'includeInternal?': type('string').describe('include Grafana Labs internal users'),
      }),
    )
    .output(InstanceUsersResponseSchema),
}
