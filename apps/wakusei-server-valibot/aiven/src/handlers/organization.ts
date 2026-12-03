import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AIGatewayOrganizationBudgetSetResponseSchema,
  AIGatewayOrganizationBudgetsGetResponseSchema,
  AIGatewayOrganizationKeyBudgetsUpdateResponseSchema,
  AIGatewayOrganizationKeyListResponseSchema,
  AIGatewayOrganizationOwnerBudgetSetResponseSchema,
  ApplicationUserAccessTokenCreateResponseSchema,
  ApplicationUserAccessTokensListResponseSchema,
  ApplicationUserCreateResponseSchema,
  ApplicationUserGetResponseSchema,
  ApplicationUserUpdateResponseSchema,
  ApplicationUsersListResponseSchema,
  BankTransferGetResponseSchema,
  BankTransferListResponseSchema,
  BillingGroupFeeBreakdownAggregateResponseSchema,
  CreditCardCreateResponseSchema,
  CreditCardDeleteResponseSchema,
  CreditCardGetResponseSchema,
  CreditCardListResponseSchema,
  CustomCloudEnvironmentCreateResponseSchema,
  CustomCloudEnvironmentDeleteResponseSchema,
  CustomCloudEnvironmentGetResponseSchema,
  CustomCloudEnvironmentPermissionsGetResponseSchema,
  CustomCloudEnvironmentPermissionsSetResponseSchema,
  CustomCloudEnvironmentProvisionResponseSchema,
  CustomCloudEnvironmentUpdateResponseSchema,
  DiscoveredOrganizationListResponseSchema,
  KafkaConnectCustomConnectorsListResponseSchema,
  KafkaConnectCustomPluginClassGetResponseSchema,
  KafkaConnectCustomPluginClassListByNameResponseSchema,
  KafkaConnectCustomPluginClassListResponseSchema,
  KafkaConnectCustomPluginClassUpdateResponseSchema,
  KafkaConnectCustomPluginFileClassListResponseSchema,
  KafkaConnectCustomPluginFileCreateResponseSchema,
  KafkaConnectCustomPluginFileGetLatestResponseSchema,
  KafkaConnectCustomPluginFileGetResponseSchema,
  KafkaConnectCustomPluginFileListByNameResponseSchema,
  KafkaConnectCustomPluginFileListResponseSchema,
  KafkaConnectCustomPluginFileUpdateResponseSchema,
  KafkaConnectCustomPluginGetResponseSchema,
  KafkaConnectCustomPluginListResponseSchema,
  KafkaConnectCustomPluginUpdateResponseSchema,
  KafkaConnectPluginDeploymentsListResponseSchema,
  ManagedAgentsAgentCreateResponseSchema,
  ManagedAgentsAgentListResponseSchema,
  ManagedAgentsAgentScheduleCreateResponseSchema,
  ManagedAgentsAgentScheduleUpdateResponseSchema,
  ManagedAgentsAgentUpdateResponseSchema,
  ManagedAgentsEnvIntegrationCreateResponseSchema,
  ManagedAgentsIntegrationCatalogResponseSchema,
  ManagedAgentsMessageListResponseSchema,
  ManagedAgentsMessageSendResponseSchema,
  ManagedAgentsSessionCreateResponseSchema,
  ManagedAgentsSessionListResponseSchema,
  OrganizationAddressCreateResponseSchema,
  OrganizationAddressDeleteResponseSchema,
  OrganizationAddressGetResponseSchema,
  OrganizationAddressListResponseSchema,
  OrganizationAddressUpdateResponseSchema,
  OrganizationAuthDomainListResponseSchema,
  OrganizationAuthenticationConfigGetResponseSchema,
  OrganizationAuthenticationConfigUpdateResponseSchema,
  OrganizationBillingGroupCreateResponseSchema,
  OrganizationBillingGroupGetResponseSchema,
  OrganizationBillingGroupListResponseSchema,
  OrganizationBillingGroupUpdateResponseSchema,
  OrganizationBillingInvoiceGetResponseSchema,
  OrganizationBillingInvoiceLinesListResponseSchema,
  OrganizationBillingInvoiceListResponseSchema,
  OrganizationBillingReportReadResponseSchema,
  OrganizationDomainAddResponseSchema,
  OrganizationDomainUpdateResponseSchema,
  OrganizationDomainVerifyResponseSchema,
  OrganizationDomainsListResponseSchema,
  OrganizationEmissionsGetResponseSchema,
  OrganizationEventLogsGetResponseSchema,
  OrganizationGetResponseSchema,
  OrganizationGovernanceAccessCreateResponseSchema,
  OrganizationGovernanceAccessCredentialsGetResponseSchema,
  OrganizationGovernanceAccessDeleteResponseSchema,
  OrganizationGovernanceAccessGetResponseSchema,
  OrganizationGovernanceAccessListResponseSchema,
  OrganizationIPAllowListGetResponseSchema,
  OrganizationMemberGroupsListResponseSchema,
  OrganizationMemberPermissionsListResponseSchema,
  OrganizationProjectsCreateResponseSchema,
  OrganizationProjectsGetResponseSchema,
  OrganizationProjectsListResponseSchema,
  OrganizationProjectsUpdateResponseSchema,
  OrganizationServiceLogCountsGetResponseSchema,
  OrganizationServiceLogsGetResponseSchema,
  OrganizationUpdateResponseSchema,
  OrganizationUserAuthenticationMethodsListResponseSchema,
  OrganizationUserGetResponseSchema,
  OrganizationUserInvitationsListResponseSchema,
  OrganizationUserListResponseSchema,
  OrganizationUserTokensListResponseSchema,
  OrganizationUserUpdateResponseSchema,
  OrganizationVpcCloudsListResponseSchema,
  OrganizationVpcCreateResponseSchema,
  OrganizationVpcDeleteResponseSchema,
  OrganizationVpcGetResponseSchema,
  OrganizationVpcListResponseSchema,
  OrganizationVpcPeeringConnectionCreateResponseSchema,
  OrganizationVpcPeeringConnectionDeleteByIdResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema,
  OrganizationVpcPeeringConnectionTypesListResponseSchema,
  OrganizationVpcPeeringConnectionsRefreshResponseSchema,
  OrganizationVpcUpdateResponseSchema,
  PaymentMethodCustomGetResponseSchema,
  PaymentMethodCustomListResponseSchema,
  PaymentMethodsListResponseSchema,
  PermissionsGetResponseSchema,
  ProjectEventLogsGetResponseSchema,
  UpgradePipelineStepCreateResponseSchema,
  UpgradePipelineStepGetResponseSchema,
  UpgradePipelineStepListResponseSchema,
  UpgradePipelineStepUpdateResponseSchema,
  UserGroupCreateResponseSchema,
  UserGroupGetResponseSchema,
  UserGroupMemberListResponseSchema,
  UserGroupUpdateResponseSchema,
  UserGroupsListResponseSchema,
  VcsIntegrationListResponseSchema,
  VcsIntegrationRepositoryBranchListResponseSchema,
  VcsIntegrationRepositoryContainerManifestFilesListResponseSchema,
  VcsIntegrationRepositoryFileScanResponseSchema,
  VcsIntegrationRepositoryListResponseSchema,
} from '../components'

export const putOrganizationOrganizationIdAiGatewayBudget = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/ai-gateway/budget',
    tags: ['AIGateway'],
    summary: 'Set the AI Gateway budget of an organization',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The caps on the whole organization, and the defaults for keys, key owners and projects that have none of their own. A scope or period left out stays as it is. Each period is a <code>limit</code>, where 0 refuses every request, or <code>unlimited</code>. The first update must give the default key budget a monthly limit, which sets the organization's budgets up; that limit can never be removed.</p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      default_key_budget: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description('Caps on each key without its own, unless left as they are'),
        ),
      ),
      default_owner_budget: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description('Caps on each key owner without their own, unless left as they are'),
        ),
      ),
      default_project_budget: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description('Caps on each project without its own, unless left as they are'),
        ),
      ),
      organization_budget: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description("Caps on the whole organization's spend, unless left as they are"),
        ),
      ),
    }),
  )
  .output(AIGatewayOrganizationBudgetSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdAiGatewayBudgets = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/ai-gateway/budgets',
    tags: ['AIGateway'],
    summary: 'Get the AI Gateway budgets of an organization',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The caps on the organization, its projects, and its human members and existing key owners, and what each has spent in the current UTC day and month.</p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(AIGatewayOrganizationBudgetsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdAiGatewayKeysBudgets = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/ai-gateway/keys/budgets',
    tags: ['AIGateway'],
    summary: 'Set the AI Gateway budget of many keys',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Sets the same periods on each of <code>key_ids</code>, or on each key of <code>owner_user_id</code>, in one go. A period left out stays as it is; one that inherits uses the default key budget. An organization admin's <code>limit</code> is an exception that a lower default does not clip.</p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      key_ids: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(500)),
          v.description('Keys to update, unless owner_user_id is given'),
        ),
      ),
      owner_user_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('Update every key of this owner instead'),
        ),
      ),
    }),
  )
  .output(AIGatewayOrganizationKeyBudgetsUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdAiGatewayKeys = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/ai-gateway/keys',
    tags: ['AIGateway'],
    summary: 'List the AI Gateway keys of an organization',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The keys of every project in the organization, with their caps and spend, newest first. Expired keys are not listed, unless <code>include_expired</code> is set. Revoked keys are not listed, unless <code>include_revoked</code> is set. The answer is not paginated and holds every matching key, so it grows with the organization's keys.</p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project_name: v.optional(v.string()),
      owner_user_id: v.optional(v.string()),
      owner_type: v.optional(v.picklist(['human', 'application_user'])),
      include_revoked: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_expired: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(AIGatewayOrganizationKeyListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdAiGatewayOwnerOwnerUserIdBudget = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/ai-gateway/owner/{owner_user_id}/budget',
    tags: ['AIGateway'],
    summary: 'Set the AI Gateway budget of a key owner',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Caps the spend of all the owner's keys together. A period left out stays as it is; one that inherits uses the default owner budget. Both periods inheriting drop the owner's own budget.</p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), owner_user_id: v.string() }))
  .output(AIGatewayOrganizationOwnerBudgetSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdApplicationUsersUserIdAccessTokens = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/application-users/{user_id}/access-tokens',
    tags: ['Application_Users'],
    summary: 'List application tokens',
    description: '<p>Returns a list of tokens for an application user.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), user_id: v.string() }))
  .output(ApplicationUserAccessTokensListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdApplicationUsersUserIdAccessTokens = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/application-users/{user_id}/access-tokens',
    tags: ['Application_Users'],
    summary: 'Create an application token',
    description: '<p>Creates a token for an application user.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      user_id: v.string(),
      description: v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Description')),
      extend_when_used: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Extend token expiration time when token is used. Only applicable if max_age_seconds is specified.',
          ),
        ),
      ),
      ip_allowlist: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(100)),
          v.description('List of allowed IP ranges'),
        ),
      ),
      max_age_seconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(315360000)),
          v.description(
            'Time the token remains valid since creation (or since last use if extend_when_used is true)',
          ),
        ),
      ),
      scopes: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(100)),
          v.description('Scopes this token is restricted to if specified'),
        ),
      ),
    }),
  )
  .output(ApplicationUserAccessTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdApplicationUsersUserIdAccessTokensTokenPrefix = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/application-users/{user_id}/access-tokens/{token_prefix}',
    tags: ['Application_Users'],
    summary: 'Delete an application token',
    description: "<p>Deletes an application user's token.</p>",
    successStatus: 204,
    successDescription: 'Delete an application token',
  })
  .input(v.object({ organization_id: v.string(), user_id: v.string(), token_prefix: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdApplicationUsers = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/application-users',
    tags: ['Application_Users'],
    summary: 'List application users',
    description: '<p>Returns a list of application users for an organization.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(ApplicationUsersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdApplicationUsers = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/application-users',
    tags: ['Application_Users'],
    summary: 'Create an application user',
    description: '<p>Creates an application user in an organization.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      is_super_admin: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Alters super admin state of the organization application user'),
        ),
      ),
      name: v.pipe(v.string(), v.description('Name')),
    }),
  )
  .output(ApplicationUserCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdApplicationUsersUserId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/application-users/{user_id}',
    tags: ['Application_Users'],
    summary: 'Get an application user',
    description: '<p>Gets profile information for an application user.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), user_id: v.string() }))
  .output(ApplicationUserGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdApplicationUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/application-users/{user_id}',
    tags: ['Application_Users'],
    summary: 'Delete an application user',
    description: '<p>Deletes an application user.</p>',
    successStatus: 204,
    successDescription: 'Delete an application user',
  })
  .input(v.object({ organization_id: v.string(), user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdApplicationUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/application-users/{user_id}',
    tags: ['Application_Users'],
    summary: 'Update details on an application user of the organization',
    description: '<p>Update details on an application user of the organization.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      user_id: v.string(),
      is_super_admin: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Alters super admin state of the organization application user'),
        ),
      ),
      name: v.pipe(v.string(), v.description('Name')),
    }),
  )
  .output(ApplicationUserUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/authentication-methods/{authentication_method_id}/domains',
    tags: ['Authentication_Methods'],
    summary: "List domains linked to an organization's identity provider",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), authentication_method_id: v.string() }))
  .output(OrganizationAuthDomainListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/authentication-methods/{authentication_method_id}/domains',
    tags: ['Authentication_Methods'],
    summary: "Link a domain to an organization's identity provider",
    successStatus: 204,
    successDescription: "Link a domain to an organization's identity provider",
  })
  .input(
    v.object({
      organization_id: v.string(),
      authentication_method_id: v.string(),
      domain_id: v.pipe(v.string(), v.description('ID of the domain')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsDomainId =
  os
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/authentication-methods/{authentication_method_id}/domains/{domain_id}',
      tags: ['Authentication_Methods'],
      summary: 'Unlink domain from authentication method',
      successStatus: 204,
      successDescription: 'Unlink domain from authentication method',
    })
    .input(
      v.object({
        organization_id: v.string(),
        authentication_method_id: v.string(),
        domain_id: v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdown = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown',
    tags: ['BillingGroup'],
    summary: 'Show fee breakdown for a billing group, aggregated by type of usage and/or service',
    description:
      "<p>Returns the charges a billing group accrued over one calendar month, aggregated so that each entry covers all usage of a single item type. Charges that belong to a project are grouped per project under <code>project_charges</code>, each with the per-service entries that make it up; charges that apply to the billing group as a whole, such as commitment fees and minimum support fees, are listed under <code>non_project_charges</code>. <code>total_charges_usd</code> is the sum of both lists. The breakdown covers usage metered for billing through the billing group's marketplace subscription. For a billing group billed in another way the request still succeeds, but <code>total_charges_usd</code> is <code>0</code> and <code>project_charges</code> and <code>non_project_charges</code> are empty; that is a valid result, not an error. A breakdown can likewise be empty, or cover only part of the month, if the way a billing group is billed changes during the reported period. These charges are billed through the marketplace rather than invoiced by Aiven, so the marketplace remains the authoritative record of what is actually charged; contact Aiven if a month that should be covered here returns no charges. The reported month is selected with the <code>since</code> parameter: the period always starts at 00:00 UTC on the first day of the month containing <code>since</code> and ends at 00:00 UTC on the first day of the following month, so <code>period_begin</code> is inclusive and <code>period_end</code> is exclusive. Metering data from before 2024-10-01 is not available; when <code>since</code> falls in an earlier month the period collapses to an empty range and no charges are returned. A month is reported once the usage it contains has been through billing finalization. Usage that has not been finalized yet is left out, so the figures for the current month grow as the month progresses and only settle after it has closed. Amounts are in USD, given as decimal strings rather than numbers so that no precision is lost, and they are stated before tax and before credits are applied. They are therefore not expected to match the amount the marketplace bills for the same period. Charges are collected per month by selecting every metering record that overlaps the month, so an individual entry may cover usage that starts before <code>period_begin</code> or ends after <code>period_end</code>; the <code>period_begin</code> and <code>period_end</code> of each entry report the usage window that entry actually covers. Because of this, the totals here can differ from the non-aggregated records returned by <code>GET /v1/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown/download</code>, which only includes records that fall entirely inside the month. Within an entry, <code>unit_price_usd</code> is the highest unit price seen among the aggregated charges, so <code>units</code> multiplied by <code>unit_price_usd</code> does not necessarily equal <code>item_price_usd</code>; <code>item_price_usd</code> is the authoritative amount. Sending an <code>Accept: text/csv</code> request header returns the same aggregated data as a CSV attachment instead of JSON. The CSV is flat, one row per aggregated entry, with the columns <code>project_name</code>, <code>item_type</code>, <code>total_units</code>, <code>unit_price_usd</code>, <code>item_total_price_usd</code>, <code>cloud_name</code>, <code>service_name</code>, <code>service_type</code>, <code>service_plan</code>, <code>usage_started_at</code> and <code>usage_finished_at</code>. <code>project_name</code> is empty for charges that are not tied to a project.</p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      billing_group_id: v.string(),
      since: v.optional(v.string()),
    }),
  )
  .output(BillingGroupFeeBreakdownAggregateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownDownload = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown/download',
    tags: ['BillingGroup'],
    summary: 'Download fee breakdown for a billing group in CSV format',
    description:
      "<p>Returns the individual metered charges a billing group accrued over one calendar month as a CSV attachment. Unlike <code>GET /v1/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown</code>, which aggregates charges per item type, this endpoint returns one row per metered charge, including the discounts that were applied to it. The CSV covers usage metered for billing through the billing group's marketplace subscription. For a billing group billed in another way the request still succeeds, but the file contains only its header row; that is a valid result, not an error. A file can likewise be empty, or cover only part of the month, if the way a billing group is billed changes during the reported period. These charges are billed through the marketplace rather than invoiced by Aiven, so the marketplace remains the authoritative record of what is actually charged; contact Aiven if a month that should be covered here contains no rows. The reported month is selected with the <code>since</code> parameter: the period always starts at 00:00 UTC on the first day of the month containing <code>since</code> and ends at 00:00 UTC on the first day of the following month. Metering data from before 2024-10-01 is not available; when <code>since</code> falls in an earlier month the period collapses to an empty range and the CSV contains only its header row. A month is reported once the usage it contains has been through billing finalization. Usage that has not been finalized yet is left out, so the rows for the current month accumulate as the month progresses and only settle after it has closed. Amounts are in USD before tax and before credits are applied, and are therefore not expected to match the amount the marketplace bills for the same period. The response is a CSV attachment with the columns <code>billing_group_id</code>, <code>status</code>, <code>item_type</code>, <code>units</code>, <code>unit_price_usd</code>, <code>item_price_usd</code>, <code>cloud_name</code>, <code>project_name</code>, <code>service_name</code>, <code>service_type</code>, <code>service_plan</code>, <code>usage_duration</code> and <code>discounts</code>. <code>usage_duration</code> is a PostgreSQL timestamp range covering the charged usage, with the start included and the end excluded, and <code>discounts</code> is a list of the discounts applied to the charge. Columns that do not apply to a charge are empty, for example <code>project_name</code> and the service columns for charges that are not tied to a service. At most 100000 rows can be downloaded for one month. A billing group whose month exceeds that returns <code>too_many_records_to_download</code> rather than a truncated file; contact Aiven to obtain the full CSV.</p>",
    successDescription: 'Returns a CSV report',
  })
  .input(
    v.object({
      organization_id: v.string(),
      billing_group_id: v.string(),
      since: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdAddresses = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/addresses',
    tags: ['Billing'],
    summary: 'List addresses of an organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(OrganizationAddressListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdAddresses = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/addresses',
    tags: ['Billing'],
    summary: 'Create new address for an organization',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      address_lines: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(3)),
        v.description('Address lines'),
      ),
      city: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('City')),
      country_code: v.pipe(v.pipe(v.string(), v.maxCodePoints(2)), v.description('Country Code')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(83)),
        v.description('Name'),
      ),
      state: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('State'))),
      zip_code: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Zip Code')),
      ),
    }),
  )
  .output(OrganizationAddressCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdAddressAddressId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/address/{address_id}',
    tags: ['Billing'],
    summary: 'Get organization address info',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), address_id: v.string() }))
  .output(OrganizationAddressGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdAddressAddressId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/address/{address_id}',
    tags: ['Billing'],
    summary: 'Delete an address of an organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), address_id: v.string() }))
  .output(OrganizationAddressDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdAddressAddressId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/address/{address_id}',
    tags: ['Billing'],
    summary: 'Update an address of an organization',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      address_id: v.string(),
      address_lines: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(3)),
          v.description('Address lines'),
        ),
      ),
      city: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('City'))),
      country_code: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(2)), v.description('Country Code')),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(83)), v.description('Name')),
      ),
      state: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('State'))),
      zip_code: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Zip Code')),
      ),
    }),
  )
  .output(OrganizationAddressUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdCustomCloudEnvironments = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/custom-cloud-environments',
    tags: ['Custom_Cloud'],
    summary: 'Create a custom cloud',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Creates a custom cloud environment in an organization.</p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      cloud_provider: v.pipe(
        v.picklist(['aws', 'azure', 'google', 'oracle']),
        v.description('Cloud provider for the BYOC cloud'),
      ),
      cloud_region: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description('Cloud region for the BYOC cloud'),
      ),
      contact_emails: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(254)),
                  v.description('User email address'),
                ),
                real_name: v.optional(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('User real name')),
                ),
                role: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('Role of this user'),
                  ),
                ),
              }),
            ),
            v.maxLength(10),
          ),
          v.description('Email addresses for notifications and alerts for this BYOC cloud'),
        ),
      ),
      deployment_model: v.pipe(
        v.picklist([
          'direct_ipsec_ingress',
          'ipsec_ingress',
          'standard',
          'standard_public',
          'pci_dss',
          'hipaa',
        ]),
        v.description('Deployment model for the BYOC cloud'),
      ),
      display_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('Short name for this BYOC cloud'),
      ),
      reserved_cidr: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(18)),
        v.description('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
      ),
      tags: v.optional(v.pipe(v.partial(v.object({})), v.description('Set of resource tags'))),
    }),
  )
  .output(CustomCloudEnvironmentCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}',
    tags: ['Custom_Cloud'],
    summary: 'Retrieve a custom cloud',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Retrieves the details of a custom cloud environment.</p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }))
  .output(CustomCloudEnvironmentGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}',
    tags: ['Custom_Cloud'],
    summary: 'Update a custom cloud',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Updates a custom cloud environment.</p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      custom_cloud_environment_id: v.string(),
      aws_iam_role_arn: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Amazon Resource Name')),
      ),
      azure_subscription_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description(
            "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
          ),
        ),
      ),
      azure_tenant_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description(
            "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
          ),
        ),
      ),
      cloud_provider: v.optional(
        v.pipe(
          v.picklist(['aws', 'azure', 'google', 'oracle']),
          v.description('Cloud provider for the BYOC cloud'),
        ),
      ),
      cloud_region: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description('Cloud region for the BYOC cloud'),
        ),
      ),
      contact_emails: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(254)),
                  v.description('User email address'),
                ),
                real_name: v.optional(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('User real name')),
                ),
                role: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('Role of this user'),
                  ),
                ),
              }),
            ),
            v.minLength(1),
            v.maxLength(10),
          ),
          v.description('Email addresses for notifications and alerts for this BYOC cloud'),
        ),
      ),
      deployment_model: v.optional(
        v.pipe(
          v.picklist([
            'direct_ipsec_ingress',
            'ipsec_ingress',
            'standard',
            'standard_public',
            'pci_dss',
            'hipaa',
          ]),
          v.description('Deployment model for the BYOC cloud'),
        ),
      ),
      display_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Short name for this BYOC cloud'),
        ),
      ),
      google_privilege_bearing_service_account_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(311)),
          v.description('Google account identifier'),
        ),
      ),
      oracle_compartment_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description(
            "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
          ),
        ),
      ),
      reserved_cidr: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(18)),
          v.description('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
        ),
      ),
      tags: v.optional(v.pipe(v.partial(v.object({})), v.description('Set of resource tags'))),
    }),
  )
  .output(CustomCloudEnvironmentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}',
    tags: ['Custom_Cloud'],
    summary: 'Delete a custom cloud',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Deletes a custom cloud environment from an organization.</p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }))
  .output(CustomCloudEnvironmentDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}/permissions',
      tags: ['Custom_Cloud'],
      summary: 'Retrieve custom cloud permissions',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Retrieves details of the permissions for using a custom cloud environment.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }))
    .output(CustomCloudEnvironmentPermissionsGetResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions =
  os
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}/permissions',
      tags: ['Custom_Cloud'],
      summary: 'Update custom cloud permissions',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Updates the permissions to use a custom cloud environment.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        custom_cloud_environment_id: v.string(),
        accounts: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(1000)),
          v.description('Accounts'),
        ),
        projects: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(1000)),
          v.description('Projects'),
        ),
      }),
    )
    .output(CustomCloudEnvironmentPermissionsSetResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdProvision =
  os
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}/provision',
      tags: ['Custom_Cloud'],
      summary: 'Provision custom cloud resources in Aiven',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Call this endpoint after running the Terraform infrastructure template in your cloud provider account. This validates the creation of the custom cloud environment and provisions the resources required for building the environment.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        custom_cloud_environment_id: v.string(),
        aws_iam_role_arn: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Amazon Resource Name')),
        ),
        azure_subscription_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
            ),
          ),
        ),
        azure_tenant_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
            ),
          ),
        ),
        google_privilege_bearing_service_account_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(311)),
            v.description('Google account identifier'),
          ),
        ),
        oracle_compartment_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
            ),
          ),
        ),
      }),
    )
    .output(CustomCloudEnvironmentProvisionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdDomains = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/domains',
    tags: ['Domains'],
    summary: 'List domains',
    description: '<p>Returns a list of all verified domains in an organization.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(OrganizationDomainsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdDomains = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/domains',
    tags: ['Domains'],
    summary: 'Create a domain',
    description: '<p>Creates a new domain in an organization.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      domain_name: v.pipe(v.string(), v.description('Name of the domain to be added')),
      verification_type: v.optional(
        v.pipe(v.picklist(['dns', 'http']), v.description('An enumeration.')),
      ),
    }),
  )
  .output(OrganizationDomainAddResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/domains/{domain_id}',
    tags: ['Domains'],
    summary: 'Delete a domain',
    description: '<p>Deletes a domain from an organization.</p>',
    successStatus: 204,
    successDescription: 'Delete a domain',
  })
  .input(v.object({ organization_id: v.string(), domain_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdDomainsDomainId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/domains/{domain_id}',
    tags: ['Domains'],
    summary: 'Update a domain',
    description: '<p>Updates a domain in an organization.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      domain_id: v.string(),
      verification_type: v.optional(
        v.pipe(v.picklist(['dns', 'http']), v.description('An enumeration.')),
      ),
    }),
  )
  .output(OrganizationDomainUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdDomainsDomainIdVerify = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/domains/{domain_id}/verify',
    tags: ['Domains'],
    summary: 'Verify a domain',
    description:
      '<p>Verifies a domain in an organization. If a user signs up to the Aiven platform with a verified domain, they are automatically added as managed users to the organization that has this domain verified.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), domain_id: v.string() }))
  .output(OrganizationDomainVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUserGroups = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/user-groups',
    tags: ['Groups'],
    summary: 'List groups',
    description: '<p>List all user groups within an organization</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(UserGroupsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdUserGroups = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/user-groups',
    tags: ['Groups'],
    summary: 'Create a group',
    description: '<p>Create a new user group in an organization</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      description: v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Description')),
      user_group_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('User Group Name'),
      ),
    }),
  )
  .output(UserGroupCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUserGroupsUserGroupId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/user-groups/{user_group_id}',
    tags: ['Groups'],
    summary: 'Retrieve a group',
    description: '<p>Retrieve the details of a user group</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), user_group_id: v.string() }))
  .output(UserGroupGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdUserGroupsUserGroupId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/user-groups/{user_group_id}',
    tags: ['Groups'],
    summary: 'Delete a group',
    description: '<p>Delete a user group from an organization</p>',
    successStatus: 204,
    successDescription: 'Delete a group',
  })
  .input(v.object({ organization_id: v.string(), user_group_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdUserGroupsUserGroupId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/user-groups/{user_group_id}',
    tags: ['Groups'],
    summary: 'Update a group',
    description: '<p>Update details of a user group</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      user_group_id: v.string(),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Description')),
      ),
      user_group_name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('User Group Name')),
      ),
    }),
  )
  .output(UserGroupUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUserGroupsUserGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/user-groups/{user_group_id}/members',
    tags: ['Groups'],
    summary: 'List group members',
    description: '<p>List members of a user group</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), user_group_id: v.string() }))
  .output(UserGroupMemberListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdUserGroupsUserGroupIdMembers = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/user-groups/{user_group_id}/members',
    tags: ['Groups'],
    summary: 'Add or remove group members',
    description: '<p>Add or remove members of a user group</p>',
    successStatus: 204,
    successDescription: 'Add or remove group members',
  })
  .input(
    v.object({
      organization_id: v.string(),
      user_group_id: v.string(),
      member_ids: v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(1024)),
        v.description('List of user IDs to apply the operation on'),
      ),
      operation: v.pipe(
        v.picklist(['add_members', 'remove_members']),
        v.description('An enumeration.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomConnectors = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-connectors',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'List custom connectors available in the organization',
    description:
      '<p>Returns one entry per plugin_name, combining plugin metadata, the latest non-deleted file version (by semver), the distinct plugin class types from that version, the total deployment_count across all versions (from user_config, synchronous), and the configuration_count of services actively running a connector class from this plugin (from service_state, collected asynchronously every ~15 minutes). Optionally filtered to a single plugin via plugin_name.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), plugin_name: v.optional(v.string()) }))
  .output(KafkaConnectCustomConnectorsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-classes/{plugin_class_name}',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Get a single plugin class by fully-qualified class name',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), plugin_class_name: v.string() }))
  .output(KafkaConnectCustomPluginClassGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-classes/{plugin_class_name}',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Update user-editable metadata of a plugin class',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      plugin_class_name: v.string(),
      author: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Plugin author.')),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Optional user-provided description of the plugin class.'),
        ),
      ),
      doc_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('URL to the plugin class documentation.'),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('Human-readable plugin class title.'),
        ),
      ),
    }),
  )
  .output(KafkaConnectCustomPluginClassUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginClasses = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-classes',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'List all plugin classes for the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(KafkaConnectCustomPluginClassListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameClasses = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}/classes',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary:
      'List plugin classes for a plugin, deduplicated by retaining the class from the latest non-deleted file version (by semver)',
    description:
      '<p>Only classes of type source, sink, transformation, predicate, converter or header_converter are returned. Returns an empty list if the plugin exists but all file versions are soft-deleted.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
  .output(KafkaConnectCustomPluginClassListByNameResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Get a single custom plugin by plugin name',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
  .output(KafkaConnectCustomPluginGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Update user-editable metadata of a custom plugin',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      plugin_name: v.string(),
      plugin_description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Optional human-readable description of the plugin (applies to all versions).',
          ),
        ),
      ),
    }),
  )
  .output(KafkaConnectCustomPluginUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Soft-delete a custom plugin and all its non-deleted file versions',
    description:
      '<p>All file versions for the plugin must have no active deployments across Kafka Connect services in the organization before deletion is allowed.</p>',
    successStatus: 204,
    successDescription: 'Soft-delete a custom plugin and all its non-deleted file versions',
  })
  .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdClasses = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-files/{plugin_file_id}/classes',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'List all plugin classes discovered for a custom plugin file',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), plugin_file_id: v.string() }))
  .output(KafkaConnectCustomPluginFileClassListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginFiles = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-files',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'List all non-deleted custom plugin files for the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(KafkaConnectCustomPluginFileListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdKafkaConnectCustomPluginFiles = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-files',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Initiate a custom plugin file upload',
    description:
      '<p>Creates an organization_custom_plugin_files record and returns a presigned S3 PUT URL the client must use to upload the JAR directly. Poll GET to check file_status until it reaches READY or FAILED.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      content_type: v.optional(
        v.pipe(
          v.picklist(['application/java-archive', 'application/zip']),
          v.description(
            "MIME type of the plugin file being uploaded. Use 'application/java-archive' for a single JAR file or 'application/zip' for a ZIP plugin bundle. Defaults to 'application/java-archive' when omitted.",
          ),
        ),
      ),
      file_description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Optional human-readable change notes specific to this plugin version.'),
        ),
      ),
      plugin_description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Optional human-readable description of the plugin (applies to all versions).',
          ),
        ),
      ),
      plugin_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          "User-provided name identifying this custom plugin (e.g. 'my-custom-connectors').",
        ),
      ),
      plugin_version: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          "User-provided version string for this plugin upload. Must be a valid PEP 440 version (e.g. '2.7.14', '1.0.0a1', '2.7.14.dev0').",
        ),
      ),
      service_type: v.pipe(
        v.literal('kafka_connect'),
        v.description('The Aiven service type this plugin is intended for.'),
      ),
    }),
  )
  .output(KafkaConnectCustomPluginFileCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-files/{plugin_file_id}',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Get a single custom plugin file with its discovered plugin classes',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), plugin_file_id: v.string() }))
  .output(KafkaConnectCustomPluginFileGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-files/{plugin_file_id}',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Update user-editable metadata of a custom plugin file',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      plugin_file_id: v.string(),
      file_description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Optional human-readable change notes specific to this plugin version.'),
        ),
      ),
    }),
  )
  .output(KafkaConnectCustomPluginFileUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-files/{plugin_file_id}',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Soft-delete a custom plugin file and its solely-associated plugin classes',
    successStatus: 204,
    successDescription: 'Soft-delete a custom plugin file and its solely-associated plugin classes',
  })
  .input(v.object({ organization_id: v.string(), plugin_file_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesLatest = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}/files/latest',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Get the latest non-deleted file version (by semver) of a given plugin',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
  .output(KafkaConnectCustomPluginFileGetLatestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFiles = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}/files',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'List all non-deleted file versions for a given plugin name',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
  .output(KafkaConnectCustomPluginFileListByNameResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPlugins = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugins',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'List all non-deleted custom plugins for the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(KafkaConnectCustomPluginListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectPluginDeployments = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/plugin-deployments',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary:
      'List custom plugin versions configured across all active Kafka Connect services in the organization',
    description:
      '<p>Returns one entry per distinct (plugin_name, plugin_version) pair, with a count of how many active services are configured with that plugin version. Reflects the service user config directly.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(KafkaConnectPluginDeploymentsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBillingGroups = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/billing-groups',
    tags: ['OrganizationBillingGroup'],
    summary: 'List billing groups in an organization',
    description:
      '<p>Without <code>limit</code> or <code>cursor</code> all billing groups are returned in a single response. Billing groups are ordered by <code>billing_group_id</code> when paginating; follow <code>next</code> until it is absent.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(30),
          v.maxValue(999),
        ),
      ),
    }),
  )
  .output(OrganizationBillingGroupListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdBillingGroups = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/billing-groups',
    tags: ['OrganizationBillingGroup'],
    summary: 'Create an organization billing group',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      billing_address_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(36)),
        v.description('Billing address ID'),
      ),
      billing_contact_emails: v.pipe(
        v.array(
          v.object({
            email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
          }),
        ),
        v.description('List of billing contact emails'),
      ),
      billing_emails: v.pipe(
        v.array(
          v.object({
            email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
          }),
        ),
        v.description('List of billing contact emails'),
      ),
      billing_group_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Billing Group Name'),
      ),
      custom_invoice_text: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Extra billing text')),
      ),
      payment_method: v.pipe(
        v.object({
          payment_method_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description('Payment method ID'),
          ),
          payment_method_type: v.pipe(
            v.picklist([
              'aws_subscription',
              'azure_subscription',
              'bank_transfer',
              'credit_card',
              'gcp_subscription',
              'custom',
            ]),
            v.description('An enumeration.'),
          ),
        }),
        v.description('Payment method'),
      ),
      shipping_address_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(36)),
        v.description('Shipping address ID'),
      ),
      vat_id: v.optional(v.pipe(v.string(), v.description('VAT ID'))),
    }),
  )
  .output(OrganizationBillingGroupCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBillingGroupBillingGroupId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/billing-group/{billing_group_id}',
    tags: ['OrganizationBillingGroup'],
    summary: 'Get organization billing group details',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), billing_group_id: v.string() }))
  .output(OrganizationBillingGroupGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdBillingGroupBillingGroupId = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/billing-group/{billing_group_id}',
    tags: ['OrganizationBillingGroup'],
    summary: 'Update organization billing group details',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      billing_group_id: v.string(),
      billing_address_id: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Billing address ID')),
      ),
      billing_contact_emails: v.optional(
        v.pipe(
          v.array(
            v.object({
              email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
            }),
          ),
          v.description('List of billing contact emails'),
        ),
      ),
      billing_emails: v.optional(
        v.pipe(
          v.array(
            v.object({
              email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
            }),
          ),
          v.description('List of billing contact emails'),
        ),
      ),
      billing_group_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Billing group name'),
        ),
      ),
      custom_invoice_text: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Extra billing text')),
      ),
      payment_method: v.optional(
        v.pipe(
          v.object({
            payment_method_id: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(36)),
              v.description('Payment method ID'),
            ),
            payment_method_type: v.pipe(
              v.picklist([
                'aws_subscription',
                'azure_subscription',
                'bank_transfer',
                'credit_card',
                'gcp_subscription',
                'custom',
              ]),
              v.description('An enumeration.'),
            ),
          }),
          v.description('Payment method'),
        ),
      ),
      shipping_address_id: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Shipping address ID')),
      ),
      vat_id: v.optional(v.pipe(v.string(), v.description('VAT ID'))),
    }),
  )
  .output(OrganizationBillingGroupUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdBillingGroupBillingGroupId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/billing-group/{billing_group_id}',
    tags: ['OrganizationBillingGroup'],
    summary: 'Delete an organization billing group',
    successStatus: 204,
    successDescription: 'Delete an organization billing group',
  })
  .input(v.object({ organization_id: v.string(), billing_group_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdInvoiceInvoiceNumberCsv = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/invoice/{invoice_number}/csv',
    tags: ['OrganizationBillingGroup'],
    summary: 'Get a single invoice as a CSV of invoice lines',
    successDescription: 'Returns a CSV report',
  })
  .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdInvoiceInvoiceNumber = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/invoice/{invoice_number}',
    tags: ['OrganizationBillingGroup'],
    summary: 'Get a single invoice',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
  .output(OrganizationBillingInvoiceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdInvoiceInvoiceNumberLines = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/invoice/{invoice_number}/lines',
    tags: ['OrganizationBillingGroup'],
    summary: 'Get invoice lines for a single invoice',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
  .output(OrganizationBillingInvoiceLinesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdInvoices = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/invoices',
    tags: ['OrganizationBillingGroup'],
    summary: 'Get a list of invoices',
    description:
      '<p>Lists the invoices of an organization whose billing period overlaps the requested date range. The date range is always bounded, so leaving out <code>starting_date</code> and <code>ending_date</code> does not list every invoice of the organization. With neither given, the range defaults to the previous full calendar month: from the first day of the previous month to the first day of the current month, both inclusive. With only <code>starting_date</code> given, the range covers the one month starting from that date. With only <code>ending_date</code> given, it covers the one month ending at that date. With both given, the range is the period between them, and <code>ending_date</code> must be after <code>starting_date</code> or the request fails with <code>bad_request</code>.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      billing_group_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      starting_date: v.optional(v.string()),
      ending_date: v.optional(v.string()),
    }),
  )
  .output(OrganizationBillingInvoiceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdInvoiceInvoiceNumberPdf = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/invoice/{invoice_number}/pdf',
    tags: ['OrganizationBillingGroup'],
    summary: 'Get a PDF invoice',
    successDescription: 'Returns a PDF report',
  })
  .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdEmissions = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/emissions',
    tags: ['OrganizationEmissions'],
    summary: 'Get organization emissions data',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      billing_group_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      starting_time: v.optional(v.string()),
      ending_time: v.optional(v.string()),
      granularity: v.optional(v.picklist(['day', 'month'])),
      group_by: v.optional(v.picklist(['none', 'project', 'billing_group'])),
    }),
  )
  .output(OrganizationEmissionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdPaymentMethodBankTransferPaymentMethodId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/payment-method/bank-transfer/{payment_method_id}',
    tags: ['OrganizationPaymentMethod'],
    summary: 'Get bank transfer payment method in the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
  .output(BankTransferGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdPaymentMethodBankTransfers = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/payment-method/bank-transfers',
    tags: ['OrganizationPaymentMethod'],
    summary: 'List bank transfers payment methods in an organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(BankTransferListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdPaymentMethodCreditCards = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/payment-method/credit-cards',
    tags: ['OrganizationPaymentMethod'],
    summary: 'List credit cards payment methods in an organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(CreditCardListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdPaymentMethodCreditCards = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/payment-method/credit-cards',
    tags: ['OrganizationPaymentMethod'],
    summary: 'Create credit card payment method in the organization',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      stripe_payment_method_id: v.pipe(v.string(), v.description('Stripe payment method ID')),
    }),
  )
  .output(CreditCardCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/payment-method/credit-card/{payment_method_id}',
    tags: ['OrganizationPaymentMethod'],
    summary: 'Get credit card payment method in the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
  .output(CreditCardGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/payment-method/credit-card/{payment_method_id}',
    tags: ['OrganizationPaymentMethod'],
    summary: 'Delete credit card payment method in the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
  .output(CreditCardDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdPaymentMethodCustomPaymentMethodId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/payment-method/custom/{payment_method_id}',
    tags: ['OrganizationPaymentMethod'],
    summary: 'Get custom payment method in the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
  .output(PaymentMethodCustomGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdPaymentMethodCustom = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/payment-method/custom',
    tags: ['OrganizationPaymentMethod'],
    summary: 'List custom payment methods in an organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(PaymentMethodCustomListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdPaymentMethods = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/payment-methods',
    tags: ['OrganizationPaymentMethod'],
    summary: 'List payment methods for an organization',
    description:
      '<p>Returns a lightweight list of payment method identifiers and their types for the given organization. This endpoint does <strong>not</strong> return full payment method metadata; it is intended for selection/association workflows where only <code>(payment_method_id, payment_method_type)</code> are needed.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(PaymentMethodsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdVpcClouds = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/vpc-clouds',
    tags: ['Organization_Vpc'],
    summary: 'List organization VPC clouds',
    description:
      '<p>List clouds available for creating organization VPCs in this organization.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(OrganizationVpcCloudsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdVpcs = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/vpcs',
    tags: ['Organization_Vpc'],
    summary: 'List organization VPCs',
    description: '<p>Lists organization VPCs in an organization.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(OrganizationVpcListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdVpcs = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/vpcs',
    tags: ['Organization_Vpc'],
    summary: 'Create organization VPC',
    description:
      '<p>Creates an organization VPC. This requires the manage-organization-networking permissions and can be also achieved using the Aiven Console, the Aiven CLI, or the Aiven Terraform Provider.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      clouds: v.pipe(
        v.pipe(
          v.array(
            v.object({
              cloud_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(256)),
                v.description('Target cloud'),
              ),
              network_cidr: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(18)),
                v.description('IPv4 network range CIDR'),
              ),
            }),
          ),
          v.length(1),
        ),
        v.description('Clouds to create this VPC in'),
      ),
      display_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('User defined display name for this VPC'),
        ),
      ),
      peering_connections: v.pipe(
        v.pipe(
          v.array(
            v.object({
              peer_azure_app_id: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
                  ),
                ),
              ),
              peer_azure_tenant_id: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('Azure tenant id in UUID4 form'),
                ),
              ),
              peer_cloud_account: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1024)),
                v.description(
                  'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                ),
              ),
              peer_region: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
                  ),
                ),
              ),
              peer_resource_group: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('Azure resource group name of the peered VPC'),
                ),
              ),
              peer_vpc: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1024)),
                v.description(
                  'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                ),
              ),
              user_peer_network_cidrs: v.optional(
                v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(128)),
                  v.description(
                    'List of private IPv4 ranges to route through the peering connection',
                  ),
                ),
              ),
            }),
          ),
          v.maxLength(128),
        ),
        v.description('List of peering connection requests for the VPC'),
      ),
    }),
  )
  .output(OrganizationVpcCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdVpcOrganizationVpcId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/vpc/{organization_vpc_id}',
    tags: ['Organization_Vpc'],
    summary: 'Get organization VPC',
    description:
      '<p>Retrieves information about an organization VPC. This requires an organization ID and an organization VPC ID, which you can find in the Aiven Console or using the Aiven API or CLI to list your organizations or VPCs.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), organization_vpc_id: v.string() }))
  .output(OrganizationVpcGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdVpcOrganizationVpcId = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/vpc/{organization_vpc_id}',
    tags: ['Organization_Vpc'],
    summary: 'Update organization VPC',
    description: '<p>Updates organization VPC properties that can be changed after creation.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      organization_vpc_id: v.string(),
      display_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('User defined display name for this VPC'),
        ),
      ),
    }),
  )
  .output(OrganizationVpcUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdVpcOrganizationVpcId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/vpc/{organization_vpc_id}',
    tags: ['Organization_Vpc'],
    summary: 'Delete organization VPC',
    description:
      '<p>Deletes an organization VPC. This requires removing all services from the VCP before deleting it. To remove the services from the VCP, either migrate them out of the VCP or delete them. Deleting the organization VPC terminates its peering connections, if any.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), organization_vpc_id: v.string() }))
  .output(OrganizationVpcDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnections = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connections',
    tags: ['Organization_Vpc'],
    summary: 'Create organization VPC peering',
    description:
      '<p>Creates a peering connection for an organization VPC. This requires the manage-organization-networking permissions and two VPCs to peer: one in Aiven and one in your cloud account (Azure, AWS, Google Cloud, or UpCloud).</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      organization_vpc_id: v.string(),
      peer_azure_app_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
          ),
        ),
      ),
      peer_azure_tenant_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Azure tenant id in UUID4 form'),
        ),
      ),
      peer_cloud_account: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
        ),
      ),
      peer_region: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
          ),
        ),
      ),
      peer_resource_group: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Azure resource group name of the peered VPC'),
        ),
      ),
      peer_vpc: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
        ),
      ),
      user_peer_network_cidrs: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(128)),
          v.description('List of private IPv4 ranges to route through the peering connection'),
        ),
      ),
    }),
  )
  .output(OrganizationVpcPeeringConnectionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionId =
  os
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connection/{peering_connection_id}',
      tags: ['Organization_Vpc'],
      summary: 'Delete organization VPC peering',
      description:
        '<p>Deletes a peering connection between an Aiven organization VPC and a VPC in your cloud account (Azure, AWS, Google Cloud, or UpCloud). This results in terminating all the traffic between the VPCs.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
        peering_connection_id: v.string(),
      }),
    )
    .output(OrganizationVpcPeeringConnectionDeleteByIdResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdUserPeerNetworkCidrs =
  os
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connection/{peering_connection_id}/user-peer-network-cidrs',
      tags: ['Organization_Vpc'],
      summary: 'Update peering connection user peer network CIDRs',
      description:
        '<p>Updates user peer network CIDRS of an organization VPC peering connection.</p><p>The API endpoint /v1/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connection/{peering_connection_id}/user-peer-network-cidrs is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/vpc/{organization_vpc_id}/user-peer-network-cidrs instead. It will be removed on 2026-04-30.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
        peering_connection_id: v.string(),
      }),
    )
    .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdVpcOrganizationVpcIdUserPeerNetworkCidrs = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/vpc/{organization_vpc_id}/user-peer-network-cidrs',
    tags: ['Organization_Vpc'],
    summary: 'Update organization VPC user peer network CIDRs',
    description: '<p>Updates organization VPC user peer network CIDRs.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      organization_vpc_id: v.string(),
      add: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.object({
                cidr: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(18)),
                  v.description('IPv4 network range CIDR'),
                ),
                peer_cloud_account: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                  ),
                ),
                peer_resource_group: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('Azure resource group name of the peered VPC'),
                  ),
                ),
                peer_vpc: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                  ),
                ),
              }),
            ),
            v.maxLength(128),
          ),
          v.description('CIDRs to add using a specific peering connection'),
        ),
      ),
      delete: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(128)),
          v.description(
            "Network CIDRs to remove from the VPC's peering connections' user_peer_network_cidrs",
          ),
        ),
      ),
    }),
  )
  .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdVpcPeeringConnectionTypes = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/vpc-peering-connection-types',
    tags: ['Organization_Vpc'],
    summary: 'List organization VPC peering connection types',
    description: '<p>Lists peering connection types available for VPCs in the organization.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(OrganizationVpcPeeringConnectionTypesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsRefresh = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connections/refresh',
    tags: ['Organization_Vpc'],
    summary: 'Check if the state of peering connections in the cloud has changed',
    description:
      '<p>Triggers an asynchronous refresh of the peering connection states for an organization VPC. Checks the state of the peering connections in the cloud provider and updates them in Aiven. To confirm the refresh has completed, retrieve the organization VPC using <code>GET /organization/{organization_id}/vpc/{organization_vpc_id}</code> and check that the <code>pending_build_only_peering_connections</code> field has returned to <code>null</code>.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), organization_vpc_id: v.string() }))
  .output(OrganizationVpcPeeringConnectionsRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdDiscoveredOrganizations = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/discovered-organizations',
    tags: ['Organizations'],
    summary: 'List the other organizations that existing managed users are part of',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(DiscoveredOrganizationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdConfigAuthentication = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/config/authentication',
    tags: ['Organizations'],
    summary: 'Retrieve authentication configuration',
    description: '<p>Retrieve current authentication configuration for an organization.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(OrganizationAuthenticationConfigGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdConfigAuthentication = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/config/authentication',
    tags: ['Organizations'],
    summary: 'Update authentication configuration',
    description: '<p>Update current authentication configuration for an organization.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      mcp_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Users can use MCP clients with services and other resources they have access to in this organization.',
          ),
        ),
      ),
      mcp_read_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'MCP connections in this organization are restricted to read-only operations.',
          ),
        ),
      ),
      oauth_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Organization users are able to use OAuth authentication.'),
        ),
      ),
      password_auth_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Organization users are able to use password authentication.'),
        ),
      ),
      personal_tokens_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Organization users can use their personal tokens to access the organization through the Aiven API or other applications.',
          ),
        ),
      ),
      personal_tokens_require_allowed_auth_method: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Organization users are able to use personal tokens that were generated from one of the allowed authentication methods.',
          ),
        ),
      ),
      saml_allow_external: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Organization users are able to use SAML authentication of other organizations.',
          ),
        ),
      ),
      saml_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Organization users are able to use SAML authentication.'),
        ),
      ),
      two_factor_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description('2FA is required to access resources in this organization.'),
        ),
      ),
    }),
  )
  .output(OrganizationAuthenticationConfigUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdBillingReport = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/billing-report',
    tags: ['Organizations'],
    summary: 'Get the billing report for an organization',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      billing_group_name: v.optional(
        v.pipe(v.string(), v.description('Name of the Billing Group to fetch invoice lines for')),
      ),
      ending_date: v.pipe(
        v.string(),
        v.description('Date before which invoice lines should be returned (exclusive)'),
      ),
      service_name: v.optional(
        v.pipe(v.string(), v.description('Name of the service to fetch invoice lines for')),
      ),
      starting_date: v.pipe(
        v.string(),
        v.description('Date after which invoice lines should be returned (inclusive)'),
      ),
    }),
  )
  .output(OrganizationBillingReportReadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}',
    tags: ['Organizations'],
    summary: 'Get information about an organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(OrganizationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}',
    tags: ['Organizations'],
    summary: 'Delete an organization',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successStatus: 204,
    successDescription: 'Delete an organization',
  })
  .input(
    v.object({
      organization_id: v.string(),
      recursive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}',
    tags: ['Organizations'],
    summary: "Update organization's details",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(83)),
          v.description('New name of the organization'),
        ),
      ),
      tier: v.optional(
        v.pipe(v.picklist(['business', 'personal']), v.description('An enumeration.')),
      ),
    }),
  )
  .output(OrganizationUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdEventLogsDownload = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/event-logs/download',
    tags: ['Organizations'],
    summary: 'Download platform event log entries as CSV',
    successDescription: 'Returns a CSV report',
  })
  .input(
    v.object({
      organization_id: v.string(),
      asset_filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              '\\': v.pipe(
                v.string(),
                v.description(
                  'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                ),
              ),
              actor: v.pipe(v.string(), v.description('Actor')),
              actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
              billing_group_id: v.pipe(v.string(), v.description('Billing Group ID')),
              project_id: v.pipe(v.string(), v.description('Project ID')),
              service_id: v.pipe(v.string(), v.description('Service ID')),
              unit_id: v.pipe(v.string(), v.description('Unit ID')),
            }),
          ),
          v.description(
            "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
          ),
        ),
      ),
      event_types: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
          ),
        ),
      ),
      from_time: v.optional(
        v.pipe(
          v.string(),
          v.description('Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.'),
        ),
      ),
      to_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdEventLogs = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/event-logs',
    tags: ['Organizations'],
    summary: 'Get platform event log entries',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      asset_filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              '\\': v.pipe(
                v.string(),
                v.description(
                  'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                ),
              ),
              actor: v.pipe(v.string(), v.description('Actor')),
              actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
              billing_group_id: v.pipe(v.string(), v.description('Billing Group ID')),
              project_id: v.pipe(v.string(), v.description('Project ID')),
              service_id: v.pipe(v.string(), v.description('Service ID')),
              unit_id: v.pipe(v.string(), v.description('Unit ID')),
            }),
          ),
          v.description(
            "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
          ),
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
          ),
        ),
      ),
      event_types: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
          ),
        ),
      ),
      from_time: v.optional(
        v.pipe(
          v.string(),
          v.description('Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(1000)), 100),
          v.description('Number of entries per page.'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.picklist(['create_time:asc', 'create_time:desc']),
          v.description(
            "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
          ),
        ),
      ),
      to_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
          ),
        ),
      ),
    }),
  )
  .output(OrganizationEventLogsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdGovernanceAccess = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/governance/access',
    tags: ['Organizations'],
    summary: 'List access for organization',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(30),
          v.maxValue(999),
        ),
      ),
      resource_name: v.optional(v.string()),
      owner_user_group_id: v.optional(v.string()),
    }),
  )
  .output(OrganizationGovernanceAccessListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdGovernanceAccess = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/governance/access',
    tags: ['Organizations'],
    summary: 'Create organization access',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      access_data: v.pipe(
        v.object({
          acls: v.pipe(
            v.array(
              v.object({
                host: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Acl host')),
                operation: v.pipe(v.picklist(['Read', 'Write']), v.description('An enumeration.')),
                permission_type: v.pipe(v.literal('ALLOW'), v.description('An enumeration.')),
                resource_name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description('Acl resource name'),
                ),
                resource_type: v.pipe(v.literal('Topic'), v.description('An enumeration.')),
              }),
            ),
            v.description('Acls'),
          ),
          project_name: v.pipe(v.string(), v.description('Project name')),
          service_name: v.pipe(v.string(), v.description('Service name')),
          username: v.pipe(
            v.string(),
            v.description('The service username assigned to the access'),
          ),
        }),
        v.description('access type specific data'),
      ),
      access_name: v.pipe(v.string(), v.description('Label to describe the access')),
      access_type: v.pipe(v.literal('KAFKA'), v.description('An enumeration.')),
      owner_user_group_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description('The ID of the group that will own the access'),
        ),
      ),
    }),
  )
  .output(OrganizationGovernanceAccessCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdGovernanceAccessAccessIdCredentials = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/governance/access/{access_id}/credentials',
    tags: ['Organizations'],
    summary: 'Get organization access credentials',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), access_id: v.string() }))
  .output(OrganizationGovernanceAccessCredentialsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdGovernanceAccessAccessId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/governance/access/{access_id}',
    tags: ['Organizations'],
    summary: 'Get organization access details',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), access_id: v.string() }))
  .output(OrganizationGovernanceAccessGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdGovernanceAccessAccessId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/governance/access/{access_id}',
    tags: ['Organizations'],
    summary: 'Delete organization access',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), access_id: v.string() }))
  .output(OrganizationGovernanceAccessDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdConfigApiClientIpAllowlist = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/config/api-client-ip-allowlist',
    tags: ['Organizations'],
    summary: 'Get organization IP range allowlist',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(OrganizationIPAllowListGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdConfigApiClientIpAllowlist = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/config/api-client-ip-allowlist',
    tags: ['Organizations'],
    summary: 'Set organization IP range allowlist',
    successStatus: 204,
    successDescription: 'Set organization IP range allowlist',
  })
  .input(
    v.object({
      organization_id: v.string(),
      api_client_ip_allowlist: v.pipe(
        v.array(v.string()),
        v.description('List of allowed IP ranges'),
      ),
      api_client_ip_allowlist_enabled: v.pipe(
        v.boolean(),
        v.description('If the IP allowlist is being enforced for this organization'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdProjects = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/projects',
    tags: ['Organizations'],
    summary: 'List projects under the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), billing_group_id: v.optional(v.string()) }))
  .output(OrganizationProjectsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjects = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/projects',
    tags: ['Organizations'],
    summary: 'Create project under the organization',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      base_port: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(30000)),
          v.description('Valid port number (10000-30000)'),
        ),
      ),
      billing_group_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Billing group ID to assign to the project.'),
      ),
      parent_id: v.optional(
        v.pipe(v.string(), v.description('Organization or unit ID to where to move the project')),
      ),
      project_id: v.pipe(v.pipe(v.string(), v.maxCodePoints(63)), v.description('Project ID')),
      tags: v.pipe(
        v.partial(
          v.object({
            ANY: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Tag value')),
          }),
        ),
        v.description('Tags'),
      ),
      tech_emails: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(254)),
                  v.description('Technical contact email'),
                ),
              }),
            ),
            v.maxLength(10),
          ),
          v.description('Technical contact emails'),
        ),
      ),
    }),
  )
  .output(OrganizationProjectsCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdProjectProjectId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/project/{project_id}',
    tags: ['Organizations'],
    summary: 'Retrieve project under the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), project_id: v.string() }))
  .output(OrganizationProjectsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdProjectProjectId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/project/{project_id}',
    tags: ['Organizations'],
    summary: 'Delete project under the organization',
    successStatus: 204,
    successDescription: 'Delete project under the organization',
  })
  .input(v.object({ organization_id: v.string(), project_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdProjectProjectId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/project/{project_id}',
    tags: ['Organizations'],
    summary: 'Update project under the organization',
    description:
      '<p>Moving a project to a different unit requires organization admin privileges (role:organization:admin). Moving to a different organization requires admin privileges in both organizations, and specifying both the target organization and the target parent unit IDs.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project_id: v.string(),
      base_port: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(30000)),
          v.description('Valid port number (10000-30000)'),
        ),
      ),
      billing_group_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "Billing group ID to assign to the project. It's required when moving projects between organizations",
          ),
        ),
      ),
      parent_id: v.optional(
        v.pipe(v.string(), v.description('Organization or unit ID to where to move the project')),
      ),
      project_name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(63)), v.description('Project name')),
      ),
      tags: v.optional(
        v.pipe(
          v.partial(
            v.object({
              ANY: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Tag value')),
            }),
          ),
          v.description('Tags'),
        ),
      ),
      tech_emails: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(254)),
                  v.description('Technical contact email'),
                ),
              }),
            ),
            v.maxLength(10),
          ),
          v.description('Technical contact emails'),
        ),
      ),
    }),
  )
  .output(OrganizationProjectsUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsCounts = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/project/{project_id}/service/{service_id}/logs/counts',
    tags: ['Organizations'],
    summary:
      'Get the number of service log entries per severity in a time window, in total and per time bucket',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project_id: v.string(),
      service_id: v.string(),
      build_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description(
            'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
          ),
        ),
      ),
      component: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description("Filter to entries from this component, as in the entries' 'component'."),
        ),
      ),
      from_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
          ),
        ),
      ),
      hostname: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
          ),
        ),
      ),
      interval_seconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400)),
          v.description(
            'Width of each time bucket in seconds, from 1 to 86400. Defaults to the time window split into 24 buckets, rounded up to whole seconds. A time window needing more than 300 buckets is rejected.',
          ),
        ),
      ),
      log_type: v.optional(
        v.pipe(
          v.picklist(['application-build', 'application-run']),
          v.description(
            'Values of the log_type filter on the project-level and organization-level service logs APIs.',
          ),
        ),
      ),
      node_role: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
          ),
        ),
      ),
      severity: v.optional(
        v.pipe(
          v.picklist([
            'emergency',
            'alert',
            'critical',
            'error',
            'warning',
            'notice',
            'info',
            'debug',
          ]),
          v.description('Filter to entries with severity at least as severe as this value.'),
        ),
      ),
      to_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
          ),
        ),
      ),
    }),
  )
  .output(OrganizationServiceLogCountsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogs = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/project/{project_id}/service/{service_id}/logs',
    tags: ['Organizations'],
    summary: 'Get service log entries',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project_id: v.string(),
      service_id: v.string(),
      build_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description(
            'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
          ),
        ),
      ),
      component: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description("Filter to entries from this component, as in the entries' 'component'."),
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'severity', 'log_type', 'build_id', 'hostname', 'node_role', 'component' and 'order_by' ('limit' may still be supplied).",
          ),
        ),
      ),
      from_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
          ),
        ),
      ),
      hostname: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(1000)), 100),
          v.description('Number of entries per page.'),
        ),
      ),
      log_type: v.optional(
        v.pipe(
          v.picklist(['application-build', 'application-run']),
          v.description(
            'Values of the log_type filter on the project-level and organization-level service logs APIs.',
          ),
        ),
      ),
      node_role: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
          ),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.picklist(['log_time:asc', 'log_time:desc']),
          v.description(
            "Sort order in 'column:direction' form. Only 'log_time:asc' and 'log_time:desc' are supported. Defaults to 'log_time:desc'. Mutually exclusive with 'cursor'.",
          ),
        ),
      ),
      severity: v.optional(
        v.pipe(
          v.picklist([
            'emergency',
            'alert',
            'critical',
            'error',
            'warning',
            'notice',
            'info',
            'debug',
          ]),
          v.description('Filter to entries with severity at least as severe as this value.'),
        ),
      ),
      to_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
          ),
        ),
      ),
    }),
  )
  .output(OrganizationServiceLogsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdInvitationUserEmail = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/invitation/{user_email}',
    tags: ['Organizations'],
    summary: 'Accept a user invitation to the organization',
    successStatus: 204,
    successDescription: 'Accept a user invitation to the organization',
  })
  .input(
    v.object({
      organization_id: v.string(),
      user_email: v.string(),
      action: v.optional(
        v.pipe(
          v.optional(v.literal('accept'), 'accept'),
          v.description('Action to be performed on the invitation'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdInvitationUserEmail = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/invitation/{user_email}',
    tags: ['Organizations'],
    summary: 'Remove an invitation to the organization',
    successStatus: 204,
    successDescription: 'Remove an invitation to the organization',
  })
  .input(v.object({ organization_id: v.string(), user_email: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdInvitation = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/invitation',
    tags: ['Organizations'],
    summary: 'List user invitations to the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(OrganizationUserInvitationsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdInvitation = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/invitation',
    tags: ['Organizations'],
    summary: 'Invite a user to the organization',
    successStatus: 204,
    successDescription: 'Invite a user to the organization',
  })
  .input(
    v.object({
      organization_id: v.string(),
      user_email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('User Email')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjectProjectIdEventLogsDownload = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/project/{project_id}/event-logs/download',
    tags: ['Organizations'],
    summary: 'Download platform event log entries for a project as CSV',
    successDescription: 'Returns a CSV report',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project_id: v.string(),
      asset_filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              '\\': v.pipe(
                v.string(),
                v.description(
                  'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                ),
              ),
              actor: v.pipe(v.string(), v.description('Actor')),
              actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
              service_id: v.pipe(v.string(), v.description('Service ID')),
            }),
          ),
          v.description(
            "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
          ),
        ),
      ),
      event_types: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
          ),
        ),
      ),
      from_time: v.optional(
        v.pipe(
          v.string(),
          v.description('Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.'),
        ),
      ),
      to_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjectProjectIdEventLogs = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/project/{project_id}/event-logs',
    tags: ['Organizations'],
    summary: 'Get platform event log entries for a project',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project_id: v.string(),
      asset_filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              '\\': v.pipe(
                v.string(),
                v.description(
                  'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                ),
              ),
              actor: v.pipe(v.string(), v.description('Actor')),
              actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
              service_id: v.pipe(v.string(), v.description('Service ID')),
            }),
          ),
          v.description(
            "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
          ),
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
          ),
        ),
      ),
      event_types: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
          ),
        ),
      ),
      from_time: v.optional(
        v.pipe(
          v.string(),
          v.description('Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(1000)), 100),
          v.description('Number of entries per page.'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.picklist(['create_time:asc', 'create_time:desc']),
          v.description(
            "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
          ),
        ),
      ),
      to_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
          ),
        ),
      ),
    }),
  )
  .output(ProjectEventLogsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdApplicationVcsIntegrations = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/application/vcs-integrations',
    tags: ['Organizations'],
    summary: 'List VCS integrations of an organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string() }))
  .output(VcsIntegrationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdBranches =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories/{remote_repository_id}/branches',
      tags: ['Organizations'],
      summary: 'List branches of a repository of a VCS integration',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        vcs_integration_id: v.string(),
        remote_repository_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(100),
          ),
        ),
      }),
    )
    .output(VcsIntegrationRepositoryBranchListResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaContainerManifestFiles =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories/{remote_repository_id}/refs/{commit_sha}/container-manifest-files',
      tags: ['Organizations'],
      summary:
        'List container manifest files (Docker and Docker Compose files) in a repository at a specific commit',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        vcs_integration_id: v.string(),
        remote_repository_id: v.string(),
        commit_sha: v.string(),
      }),
    )
    .output(VcsIntegrationRepositoryContainerManifestFilesListResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaScanContainerManifest =
  os
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories/{remote_repository_id}/refs/{commit_sha}/scan-container-manifest',
      tags: ['Organizations'],
      summary: 'Scan a container manifest file by path, including detected ports',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        vcs_integration_id: v.string(),
        remote_repository_id: v.string(),
        commit_sha: v.string(),
        branch: v.pipe(v.string(), v.description('Branch name')),
        file_path: v.pipe(v.string(), v.description('File path')),
        repository_url: v.pipe(v.string(), v.description('Repository URL')),
      }),
    )
    .output(VcsIntegrationRepositoryFileScanResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositories =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories',
      tags: ['Organizations'],
      summary: 'List repositories of a VCS integration',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        vcs_integration_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(100),
          ),
        ),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      }),
    )
    .output(VcsIntegrationRepositoryListResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdPermissionsResourceTypeResourceId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/permissions/{resource_type}/{resource_id}',
    tags: ['Permissions'],
    summary: 'List of permissions',
    description: '<p>Returns a list of permissions for a resource.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      resource_type: v.picklist(['project', 'organization', 'organization_unit']),
      resource_id: v.string(),
    }),
  )
  .output(PermissionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdPermissionsResourceTypeResourceId = os
  .route({
    method: 'PUT',
    path: '/organization/{organization_id}/permissions/{resource_type}/{resource_id}',
    tags: ['Permissions'],
    summary: 'Set permissions',
    description:
      '<p>Replaces permissions for a resource. The entries entry provided in the request body are applied, replacing all the previously defined permissions defined on the specified resource. Updates are not atomic (changes are computed and each are individually applied); if an error occurs, permissions may have been partially updated. They are however idempotent, so in case of transient errors it is possible to simply retry the request.</p>',
    successStatus: 204,
    successDescription: 'Set permissions',
  })
  .input(
    v.object({
      organization_id: v.string(),
      resource_type: v.picklist(['project', 'organization', 'organization_unit']),
      resource_id: v.string(),
      permissions: v.pipe(
        v.array(
          v.object({
            permissions: v.pipe(v.array(v.string()), v.description('List of roles')),
            principal_id: v.pipe(v.string(), v.description('ID of the principal')),
            principal_type: v.pipe(
              v.picklist(['user', 'user_group']),
              v.description('An enumeration.'),
            ),
          }),
        ),
        v.description('List of roles to set'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdPermissionsResourceTypeResourceId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/permissions/{resource_type}/{resource_id}',
    tags: ['Permissions'],
    summary: 'Update permissions',
    description:
      '<p>Updates permissions for a resource. Each entry provided in the request body is applied, replacing the previous assignment for the target principal. To remove permission assignments an entry with an empty set of permissions must be provided. Updates are not atomic (each entry is individually applied); if an error occurs, permissions may have been partially updated. They are however idempotent, so in case of transient errors it is possible to simply retry the request.</p>',
    successStatus: 204,
    successDescription: 'Update permissions',
  })
  .input(
    v.object({
      organization_id: v.string(),
      resource_type: v.picklist(['project', 'organization', 'organization_unit']),
      resource_id: v.string(),
      operation: v.optional(
        v.pipe(
          v.optional(v.picklist(['grant', 'set', 'revoke']), 'set'),
          v.description('An enumeration.'),
        ),
      ),
      permissions: v.pipe(
        v.array(
          v.object({
            permissions: v.pipe(v.array(v.string()), v.description('List of roles')),
            principal_id: v.pipe(v.string(), v.description('ID of the principal')),
            principal_type: v.pipe(
              v.picklist(['user', 'user_group']),
              v.description('An enumeration.'),
            ),
          }),
        ),
        v.description('List of roles to adjust'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdProjectProjectManagedAgentsAgent = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/project/{project}/managed-agents/agent',
    tags: ['Service:_Managed_Agents'],
    summary: 'List agents in an environment',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Agents whose Aiven permissions exceed the caller's own project access are hidden.</p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), project: v.string() }))
  .output(ManagedAgentsAgentListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjectProjectManagedAgentsAgent = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/project/{project}/managed-agents/agent',
    tags: ['Service:_Managed_Agents'],
    summary: 'Create an agent in an environment',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project: v.string(),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description("Ignored today; the project's environment is resolved server-side."),
        ),
      ),
      model: v.pipe(v.string(), v.description('LLM model handle')),
      name: v.pipe(v.string(), v.description('Agent name')),
      system_instructions: v.optional(
        v.pipe(v.string(), v.description('System instructions for the agent')),
      ),
      tool_ids: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Tool IDs to attach (from MCP integration tools)'),
        ),
      ),
    }),
  )
  .output(ManagedAgentsAgentCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSchedule = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/schedule',
    tags: ['Service:_Managed_Agents'],
    summary: 'Create a schedule for an agent',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project: v.string(),
      agent_id: v.string(),
      cron_expr: v.pipe(v.string(), v.description('Cron expression (5-field)')),
      enabled: v.optional(
        v.pipe(v.optional(v.boolean(), true), v.description('Whether the schedule starts active')),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description("Ignored today; the project's environment is resolved server-side."),
        ),
      ),
      name: v.pipe(v.string(), v.description('Schedule name')),
      prompt: v.pipe(v.string(), v.description('Prompt sent to the agent on each run')),
      timezone: v.optional(v.pipe(v.optional(v.string(), 'UTC'), v.description('IANA timezone'))),
    }),
  )
  .output(ManagedAgentsAgentScheduleCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleScheduleId =
  os
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/schedule/{schedule_id}',
      tags: ['Service:_Managed_Agents'],
      summary: 'Update a schedule',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        schedule_id: v.string(),
        cron_expr: v.optional(v.pipe(v.string(), v.description('Updated cron expression'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable the schedule'))),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Updated schedule name'))),
        prompt: v.optional(v.pipe(v.string(), v.description('Updated prompt'))),
        timezone: v.optional(v.pipe(v.string(), v.description('Updated IANA timezone'))),
      }),
    )
    .output(ManagedAgentsAgentScheduleUpdateResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}',
    tags: ['Service:_Managed_Agents'],
    summary: 'Update an agent (partial: name, model, and/or system instructions)',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project: v.string(),
      agent_id: v.string(),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description("Ignored today; the project's environment is resolved server-side."),
        ),
      ),
      model: v.optional(v.pipe(v.string(), v.description('Updated model handle'))),
      name: v.optional(v.pipe(v.string(), v.description('Updated agent name'))),
      system_instructions: v.optional(
        v.pipe(v.string(), v.description('Updated system instructions')),
      ),
      tool_ids: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Updated tool IDs to attach (from MCP integration tools)'),
        ),
      ),
    }),
  )
  .output(ManagedAgentsAgentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjectProjectManagedAgentsEnvironmentEnvironmentIntegration =
  os
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project}/managed-agents/environment/{environment}/integration',
      tags: ['Service:_Managed_Agents'],
      summary: 'Connect an MCP integration to an environment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        environment: v.string(),
        catalog_type: v.pipe(v.string(), v.description('Catalog integration type identifier')),
        credentials: v.optional(
          v.pipe(
            v.partial(v.object({ ANY: v.pipe(v.string(), v.description('Credential value')) })),
            v.description('Credential values keyed by catalog field name'),
          ),
        ),
        custom_url: v.optional(
          v.pipe(v.string(), v.description('Custom MCP server URL (for non-catalog integrations)')),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Unique instance name'),
        ),
        read_only: v.optional(
          v.pipe(v.optional(v.boolean(), true), v.description('Read-only mode')),
        ),
      }),
    )
    .output(ManagedAgentsEnvIntegrationCreateResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdProjectProjectManagedAgentsIntegrationCatalog = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/project/{project}/managed-agents/integration/catalog',
    tags: ['Service:_Managed_Agents'],
    summary: 'List available MCP integrations',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), project: v.string() }))
  .output(ManagedAgentsIntegrationCatalogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/session/{session_id}/message',
      tags: ['Service:_Managed_Agents'],
      summary: 'List messages in a session',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        session_id: v.string(),
      }),
    )
    .output(ManagedAgentsMessageListResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage =
  os
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/session/{session_id}/message',
      tags: ['Service:_Managed_Agents'],
      summary: 'Send a message to an agent within a session',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>When <code>stream</code> is set, the runtime's response is proxied to the client as Server-Sent Events. Streaming relies on a rapu-level passthrough; a runtime-agnostic redesign is tracked separately (deferred-streaming). Note for generated clients: the declared response schema describes the <code>stream: false</code> body only. OpenAPI here cannot express a streamed response, so with <code>stream: true</code> the actual response is <code>text/event-stream</code>: <code>data:</code>-prefixed JSON frames terminated by a <code>data: [DONE]</code> sentinel, with <code>: heartbeat</code> comment frames roughly every 15s to keep proxies from closing an idle connection (see <code>avn.rapu.sse_streaming</code>). The status commits to 200 before the first frame, so a late failure arrives in-band as an <code>error</code> event, not as an HTTP error. Console code must therefore take only the <strong>request</strong> type from the generated client for this endpoint and never its response type.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        session_id: v.string(),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        message: v.pipe(v.string(), v.description('User message text')),
        stream: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Stream the response as Server-Sent Events'),
          ),
        ),
      }),
    )
    .output(ManagedAgentsMessageSendResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/session',
    tags: ['Service:_Managed_Agents'],
    summary: "List an agent's sessions",
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project: v.string(),
      agent_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(ManagedAgentsSessionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/session',
    tags: ['Service:_Managed_Agents'],
    summary: 'Create a session for an agent',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      project: v.string(),
      agent_id: v.string(),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description("Ignored today; the project's environment is resolved server-side."),
        ),
      ),
    }),
  )
  .output(ManagedAgentsSessionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUpgradePipelineSteps = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/upgrade-pipeline/steps',
    tags: ['Upgrade_pipeline'],
    summary: 'List upgrade steps',
    description: '<p>List upgrade steps in the organization.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(30),
          v.maxValue(999),
        ),
      ),
      source_project_name: v.optional(v.pipe(v.string(), v.maxCodePoints(63))),
      source_service_name: v.optional(v.pipe(v.string(), v.maxCodePoints(36))),
      destination_project_name: v.optional(v.pipe(v.string(), v.maxCodePoints(63))),
      destination_service_name: v.optional(v.pipe(v.string(), v.maxCodePoints(36))),
    }),
  )
  .output(UpgradePipelineStepListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdUpgradePipelineSteps = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/upgrade-pipeline/steps',
    tags: ['Upgrade_pipeline'],
    summary: 'Create an upgrade step',
    description:
      '<p>Customer must have write access to both source and destination projects (read-only is not enough). Both services must belong to the organization in the URL (and thus the same organization). Initial validation is seeded based on the destination service type pinned release.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      auto_validation_delay_days: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Days before automatic validation (defaults to 7)'),
        ),
      ),
      destination_project_name: v.pipe(v.string(), v.description('Destination project name')),
      destination_service_name: v.pipe(v.string(), v.description('Destination service name')),
      source_project_name: v.pipe(v.string(), v.description('Source project name')),
      source_service_name: v.pipe(v.string(), v.description('Source service name')),
    }),
  )
  .output(UpgradePipelineStepCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUpgradePipelineStepsStepId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/upgrade-pipeline/steps/{step_id}',
    tags: ['Upgrade_pipeline'],
    summary: 'Get details of a specific upgrade step',
    description: '<p>Customer must have access to both source and destination projects.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), step_id: v.pipe(v.string(), v.codePoints(36)) }))
  .output(UpgradePipelineStepGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdUpgradePipelineStepsStepId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/upgrade-pipeline/steps/{step_id}',
    tags: ['Upgrade_pipeline'],
    summary: 'Delete an upgrade step',
    description:
      '<p>Customer must have write access to both source and destination projects (read-only is not enough). Both services must belong to the organization in the URL (and thus the same organization).</p>',
    successStatus: 204,
    successDescription: 'Delete an upgrade step',
  })
  .input(v.object({ organization_id: v.string(), step_id: v.pipe(v.string(), v.codePoints(36)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdUpgradePipelineStepsStepId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/upgrade-pipeline/steps/{step_id}',
    tags: ['Upgrade_pipeline'],
    summary: 'Update an upgrade step',
    description:
      '<p>Customer must have write access to both source and destination projects (read-only is not enough). Both services must belong to the organization in the URL (and thus the same organization). The new auto validation delay in days must be greater than zero.</p>',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      step_id: v.pipe(v.string(), v.codePoints(36)),
      auto_validation_delay_days: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Days before automatic validation'),
        ),
      ),
    }),
  )
  .output(UpgradePipelineStepUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUserMemberUserIdUserGroups = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/user/{member_user_id}/user-groups',
    tags: ['Users'],
    summary: "List user groups of the organization's member",
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
  .output(OrganizationMemberGroupsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUserMemberUserIdPermissions = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/user/{member_user_id}/permissions',
    tags: ['Users'],
    summary: "List resources permissions of the organization's member",
    description:
      '<p>Returns a comprehensive list of resources within an organization, including units, projects, and the organization itself, along with the specific permissions assigned to the user for each resource.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
  .output(OrganizationMemberPermissionsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUserMemberUserIdAuthenticationMethods = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/user/{member_user_id}/authentication_methods',
    tags: ['Users'],
    summary: 'List authentication methods for a user in the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
  .output(OrganizationUserAuthenticationMethodsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUserMemberUserId = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/user/{member_user_id}',
    tags: ['Users'],
    summary: 'Get details on a user of the organization',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
  .output(OrganizationUserGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdUserMemberUserId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/user/{member_user_id}',
    tags: ['Users'],
    summary: 'Remove a user from the organization',
    successStatus: 204,
    successDescription: 'Remove a user from the organization',
  })
  .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdUserMemberUserId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization_id}/user/{member_user_id}',
    tags: ['Users'],
    summary: 'Update details on a user of the organization',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      member_user_id: v.string(),
      city: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(512)), v.description('City'))),
      country: v.optional(v.pipe(v.string(), v.description('Country'))),
      department: v.optional(v.pipe(v.string(), v.description('Department'))),
      is_super_admin: v.optional(
        v.pipe(v.boolean(), v.description('Alters super admin state of the organization user')),
      ),
      job_title: v.optional(v.pipe(v.string(), v.description('Job Title'))),
      real_name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Real Name')),
      ),
      state: v.optional(
        v.pipe(v.picklist(['active', 'deactivated', 'deleted']), v.description('An enumeration.')),
      ),
    }),
  )
  .output(OrganizationUserUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUser = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/user',
    tags: ['Users'],
    summary: 'List users of the organization',
    successDescription: 'Response',
  })
  .input(
    v.object({
      organization_id: v.string(),
      include_application_users: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(OrganizationUserListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdUserMemberUserIdResetPassword = os
  .route({
    method: 'POST',
    path: '/organization/{organization_id}/user/{member_user_id}/reset_password',
    tags: ['Users'],
    summary: 'Reset the password of a managed user in the organization',
    successStatus: 204,
    successDescription: 'Reset the password of a managed user in the organization',
  })
  .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdUserMemberUserIdAccessTokenTokenPrefix = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization_id}/user/{member_user_id}/access-token/{token_prefix}',
    tags: ['Users'],
    summary: 'Revoke the token of a managed user in the organization',
    successStatus: 204,
    successDescription: 'Revoke the token of a managed user in the organization',
  })
  .input(
    v.object({ organization_id: v.string(), member_user_id: v.string(), token_prefix: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdUserMemberUserIdAccessTokens = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/user/{member_user_id}/access-tokens',
    tags: ['Users'],
    summary: "List tokens from an organization's member",
    description:
      '<p>Returns tokens generated using general authentication methods or authentication methods linked to the organization.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
  .output(OrganizationUserTokensListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
