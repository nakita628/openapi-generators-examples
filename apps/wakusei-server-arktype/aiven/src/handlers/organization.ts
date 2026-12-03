import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      organization_id: type('string'),
      'default_key_budget?': type({}).describe(
        'Caps on each key without its own, unless left as they are',
      ),
      'default_owner_budget?': type({}).describe(
        'Caps on each key owner without their own, unless left as they are',
      ),
      'default_project_budget?': type({}).describe(
        'Caps on each project without its own, unless left as they are',
      ),
      'organization_budget?': type({}).describe(
        "Caps on the whole organization's spend, unless left as they are",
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      'key_ids?': type('string[]')
        .and(type('1 <= unknown[] <= 500'))
        .describe('Keys to update, unless owner_user_id is given'),
      'owner_user_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe('Update every key of this owner instead'),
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
    type({
      organization_id: type('string'),
      'project_name?': type('string'),
      'owner_user_id?': type('string'),
      'owner_type?': type("'human' | 'application_user'"),
      'include_revoked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ organization_id: type('string'), owner_user_id: type('string') }))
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
  .input(type({ organization_id: type('string'), user_id: type('string') }))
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
    type({
      organization_id: type('string'),
      user_id: type('string'),
      description: type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description'),
      'extend_when_used?': type('boolean').describe(
        'Extend token expiration time when token is used. Only applicable if max_age_seconds is specified.',
      ),
      'ip_allowlist?': type('string[]')
        .and(type('unknown[] <= 100'))
        .describe('List of allowed IP ranges'),
      'max_age_seconds?': type('number.integer >= 600 & number.integer <= 315360000').describe(
        'Time the token remains valid since creation (or since last use if extend_when_used is true)',
      ),
      'scopes?': type('string[]')
        .and(type('unknown[] <= 100'))
        .describe('Scopes this token is restricted to if specified'),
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
  .input(
    type({
      organization_id: type('string'),
      user_id: type('string'),
      token_prefix: type('string'),
    }),
  )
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      'is_super_admin?': type('boolean').describe(
        'Alters super admin state of the organization application user',
      ),
      name: type('string').describe('Name'),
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
  .input(type({ organization_id: type('string'), user_id: type('string') }))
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
  .input(type({ organization_id: type('string'), user_id: type('string') }))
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
    type({
      organization_id: type('string'),
      user_id: type('string'),
      'is_super_admin?': type('boolean').describe(
        'Alters super admin state of the organization application user',
      ),
      name: type('string').describe('Name'),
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
  .input(type({ organization_id: type('string'), authentication_method_id: type('string') }))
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
    type({
      organization_id: type('string'),
      authentication_method_id: type('string'),
      domain_id: type('string').describe('ID of the domain'),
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
      type({
        organization_id: type('string'),
        authentication_method_id: type('string'),
        domain_id: type('string'),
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
    type({
      organization_id: type('string'),
      billing_group_id: type('string'),
      'since?': type('string'),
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
    type({
      organization_id: type('string'),
      billing_group_id: type('string'),
      'since?': type('string'),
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      address_lines: type('string[]').and(type('1 <= unknown[] <= 3')).describe('Address lines'),
      city: type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('City'),
      country_code: type('string')
        .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
        .describe('Country Code'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
        .describe('Name'),
      'state?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('State'),
      'zip_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Zip Code'),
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
  .input(type({ organization_id: type('string'), address_id: type('string') }))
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
  .input(type({ organization_id: type('string'), address_id: type('string') }))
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
    type({
      organization_id: type('string'),
      address_id: type('string'),
      'address_lines?': type('string[]').and(type('1 <= unknown[] <= 3')).describe('Address lines'),
      'city?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('City'),
      'country_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
        .describe('Country Code'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
        .describe('Name'),
      'state?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('State'),
      'zip_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Zip Code'),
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
    type({
      organization_id: type('string'),
      cloud_provider: type("'aws' | 'azure' | 'google' | 'oracle'").describe(
        'Cloud provider for the BYOC cloud',
      ),
      cloud_region: type('string')
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('Cloud region for the BYOC cloud'),
      'contact_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('User email address'),
            'real_name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('User real name'),
            'role?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Role of this user'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Email addresses for notifications and alerts for this BYOC cloud'),
      deployment_model: type(
        "'direct_ipsec_ingress' | 'ipsec_ingress' | 'standard' | 'standard_public' | 'pci_dss' | 'hipaa'",
      ).describe('Deployment model for the BYOC cloud'),
      display_name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Short name for this BYOC cloud'),
      reserved_cidr: type('string')
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
        .describe('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
      'tags?': type({}).describe('Set of resource tags'),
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
  .input(type({ organization_id: type('string'), custom_cloud_environment_id: type('string') }))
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
    type({
      organization_id: type('string'),
      custom_cloud_environment_id: type('string'),
      'aws_iam_role_arn?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Amazon Resource Name'),
      'azure_subscription_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
        ),
      'azure_tenant_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
        ),
      'cloud_provider?': type("'aws' | 'azure' | 'google' | 'oracle'").describe(
        'Cloud provider for the BYOC cloud',
      ),
      'cloud_region?': type('string')
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('Cloud region for the BYOC cloud'),
      'contact_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('User email address'),
            'real_name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('User real name'),
            'role?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Role of this user'),
          }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 10'))
        .describe('Email addresses for notifications and alerts for this BYOC cloud'),
      'deployment_model?': type(
        "'direct_ipsec_ingress' | 'ipsec_ingress' | 'standard' | 'standard_public' | 'pci_dss' | 'hipaa'",
      ).describe('Deployment model for the BYOC cloud'),
      'display_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Short name for this BYOC cloud'),
      'google_privilege_bearing_service_account_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 311 || ctx.mustBe('at most 311 characters'))
        .describe('Google account identifier'),
      'oracle_compartment_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
        ),
      'reserved_cidr?': type('string')
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
        .describe('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
      'tags?': type({}).describe('Set of resource tags'),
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
  .input(type({ organization_id: type('string'), custom_cloud_environment_id: type('string') }))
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
    .input(type({ organization_id: type('string'), custom_cloud_environment_id: type('string') }))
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
      type({
        organization_id: type('string'),
        custom_cloud_environment_id: type('string'),
        accounts: type('string[]').and(type('0 <= unknown[] <= 1000')).describe('Accounts'),
        projects: type('string[]').and(type('0 <= unknown[] <= 1000')).describe('Projects'),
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
      type({
        organization_id: type('string'),
        custom_cloud_environment_id: type('string'),
        'aws_iam_role_arn?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Amazon Resource Name'),
        'azure_subscription_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe(
            "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
          ),
        'azure_tenant_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe(
            "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
          ),
        'google_privilege_bearing_service_account_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 311 || ctx.mustBe('at most 311 characters'))
          .describe('Google account identifier'),
        'oracle_compartment_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      domain_name: type('string').describe('Name of the domain to be added'),
      'verification_type?': type("'dns' | 'http'").describe('An enumeration.'),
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
  .input(type({ organization_id: type('string'), domain_id: type('string') }))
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
    type({
      organization_id: type('string'),
      domain_id: type('string'),
      'verification_type?': type("'dns' | 'http'").describe('An enumeration.'),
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
  .input(type({ organization_id: type('string'), domain_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      description: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Description'),
      user_group_name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('User Group Name'),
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
  .input(type({ organization_id: type('string'), user_group_id: type('string') }))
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
  .input(type({ organization_id: type('string'), user_group_id: type('string') }))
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
    type({
      organization_id: type('string'),
      user_group_id: type('string'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Description'),
      'user_group_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('User Group Name'),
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
  .input(type({ organization_id: type('string'), user_group_id: type('string') }))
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
    type({
      organization_id: type('string'),
      user_group_id: type('string'),
      member_ids: type('string[]')
        .and(type('unknown[] <= 1024'))
        .describe('List of user IDs to apply the operation on'),
      operation: type("'add_members' | 'remove_members'").describe('An enumeration.'),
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
  .input(type({ organization_id: type('string'), 'plugin_name?': type('string') }))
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
  .input(type({ organization_id: type('string'), plugin_class_name: type('string') }))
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
    type({
      organization_id: type('string'),
      plugin_class_name: type('string'),
      'author?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Plugin author.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Optional user-provided description of the plugin class.'),
      'doc_url?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('URL to the plugin class documentation.'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Human-readable plugin class title.'),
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
  .input(type({ organization_id: type('string') }))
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
  .input(type({ organization_id: type('string'), plugin_name: type('string') }))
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
  .input(type({ organization_id: type('string'), plugin_name: type('string') }))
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
    type({
      organization_id: type('string'),
      plugin_name: type('string'),
      'plugin_description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Optional human-readable description of the plugin (applies to all versions).'),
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
  .input(type({ organization_id: type('string'), plugin_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdClasses = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugin-files/{plugin_file_id}/classes',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'List all plugin classes discovered for a custom plugin file',
    successDescription: 'Response',
  })
  .input(type({ organization_id: type('string'), plugin_file_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      'content_type?': type("'application/java-archive' | 'application/zip'").describe(
        "MIME type of the plugin file being uploaded. Use 'application/java-archive' for a single JAR file or 'application/zip' for a ZIP plugin bundle. Defaults to 'application/java-archive' when omitted.",
      ),
      'file_description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Optional human-readable change notes specific to this plugin version.'),
      'plugin_description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Optional human-readable description of the plugin (applies to all versions).'),
      plugin_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "User-provided name identifying this custom plugin (e.g. 'my-custom-connectors').",
        ),
      plugin_version: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          "User-provided version string for this plugin upload. Must be a valid PEP 440 version (e.g. '2.7.14', '1.0.0a1', '2.7.14.dev0').",
        ),
      service_type: type("'kafka_connect'").describe(
        'The Aiven service type this plugin is intended for.',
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
  .input(type({ organization_id: type('string'), plugin_file_id: type('string') }))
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
    type({
      organization_id: type('string'),
      plugin_file_id: type('string'),
      'file_description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Optional human-readable change notes specific to this plugin version.'),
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
  .input(type({ organization_id: type('string'), plugin_file_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesLatest = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}/files/latest',
    tags: ['Kafka_Connect_Custom_Plugins'],
    summary: 'Get the latest non-deleted file version (by semver) of a given plugin',
    successDescription: 'Response',
  })
  .input(type({ organization_id: type('string'), plugin_name: type('string') }))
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
  .input(type({ organization_id: type('string'), plugin_name: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 30 & number.integer <= 999'),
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
    type({
      organization_id: type('string'),
      billing_address_id: type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Billing address ID'),
      billing_contact_emails: type(
        type({
          email: type('string')
            .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
            .describe('Email'),
        }),
      )
        .array()
        .describe('List of billing contact emails'),
      billing_emails: type(
        type({
          email: type('string')
            .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
            .describe('Email'),
        }),
      )
        .array()
        .describe('List of billing contact emails'),
      billing_group_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Billing Group Name'),
      'custom_invoice_text?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Extra billing text'),
      payment_method: type({
        payment_method_id: type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Payment method ID'),
        payment_method_type: type(
          "'aws_subscription' | 'azure_subscription' | 'bank_transfer' | 'credit_card' | 'gcp_subscription' | 'custom'",
        ).describe('An enumeration.'),
      }).describe('Payment method'),
      shipping_address_id: type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Shipping address ID'),
      'vat_id?': type('string').describe('VAT ID'),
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
  .input(type({ organization_id: type('string'), billing_group_id: type('string') }))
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
    type({
      organization_id: type('string'),
      billing_group_id: type('string'),
      'billing_address_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Billing address ID'),
      'billing_contact_emails?': type(
        type({
          email: type('string')
            .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
            .describe('Email'),
        }),
      )
        .array()
        .describe('List of billing contact emails'),
      'billing_emails?': type(
        type({
          email: type('string')
            .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
            .describe('Email'),
        }),
      )
        .array()
        .describe('List of billing contact emails'),
      'billing_group_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Billing group name'),
      'custom_invoice_text?': type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('Extra billing text'),
      'payment_method?': type({
        payment_method_id: type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Payment method ID'),
        payment_method_type: type(
          "'aws_subscription' | 'azure_subscription' | 'bank_transfer' | 'credit_card' | 'gcp_subscription' | 'custom'",
        ).describe('An enumeration.'),
      }).describe('Payment method'),
      'shipping_address_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Shipping address ID'),
      'vat_id?': type('string').describe('VAT ID'),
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
  .input(type({ organization_id: type('string'), billing_group_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdInvoiceInvoiceNumberCsv = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/invoice/{invoice_number}/csv',
    tags: ['OrganizationBillingGroup'],
    summary: 'Get a single invoice as a CSV of invoice lines',
    successDescription: 'Returns a CSV report',
  })
  .input(type({ organization_id: type('string'), invoice_number: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdInvoiceInvoiceNumber = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/invoice/{invoice_number}',
    tags: ['OrganizationBillingGroup'],
    summary: 'Get a single invoice',
    successDescription: 'Response',
  })
  .input(type({ organization_id: type('string'), invoice_number: type('string') }))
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
  .input(type({ organization_id: type('string'), invoice_number: type('string') }))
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
    type({
      organization_id: type('string'),
      'billing_group_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'starting_date?': type('string'),
      'ending_date?': type('string'),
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
  .input(type({ organization_id: type('string'), invoice_number: type('string') }))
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
    type({
      organization_id: type('string'),
      'project_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'billing_group_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'starting_time?': type('string'),
      'ending_time?': type('string'),
      'granularity?': type("'day' | 'month'"),
      'group_by?': type("'none' | 'project' | 'billing_group'"),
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
  .input(type({ organization_id: type('string'), payment_method_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      stripe_payment_method_id: type('string').describe('Stripe payment method ID'),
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
  .input(type({ organization_id: type('string'), payment_method_id: type('string') }))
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
  .input(type({ organization_id: type('string'), payment_method_id: type('string') }))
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
  .input(type({ organization_id: type('string'), payment_method_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      clouds: type(
        type(
          type({
            cloud_name: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Target cloud'),
            network_cidr: type('string')
              .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
              .describe('IPv4 network range CIDR'),
          }),
        ).array(),
      )
        .and(type('unknown[] == 1'))
        .describe('Clouds to create this VPC in'),
      'display_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('User defined display name for this VPC'),
      peering_connections: type(
        type(
          type({
            'peer_azure_app_id?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
              ),
            'peer_azure_tenant_id?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('Azure tenant id in UUID4 form'),
            peer_cloud_account: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
              ),
            'peer_region?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
              ),
            'peer_resource_group?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('Azure resource group name of the peered VPC'),
            peer_vpc: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
              ),
            'user_peer_network_cidrs?': type('string[]')
              .and(type('unknown[] <= 128'))
              .describe('List of private IPv4 ranges to route through the peering connection'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 128'))
        .describe('List of peering connection requests for the VPC'),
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
  .input(type({ organization_id: type('string'), organization_vpc_id: type('string') }))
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
    type({
      organization_id: type('string'),
      organization_vpc_id: type('string'),
      'display_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('User defined display name for this VPC'),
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
  .input(type({ organization_id: type('string'), organization_vpc_id: type('string') }))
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
    type({
      organization_id: type('string'),
      organization_vpc_id: type('string'),
      'peer_azure_app_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
        ),
      'peer_azure_tenant_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Azure tenant id in UUID4 form'),
      peer_cloud_account: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
        ),
      'peer_region?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
        ),
      'peer_resource_group?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Azure resource group name of the peered VPC'),
      peer_vpc: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
        ),
      'user_peer_network_cidrs?': type('string[]')
        .and(type('unknown[] <= 128'))
        .describe('List of private IPv4 ranges to route through the peering connection'),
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
      type({
        organization_id: type('string'),
        organization_vpc_id: type('string'),
        peering_connection_id: type('string'),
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
      type({
        organization_id: type('string'),
        organization_vpc_id: type('string'),
        peering_connection_id: type('string'),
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
    type({
      organization_id: type('string'),
      organization_vpc_id: type('string'),
      'add?': type(
        type(
          type({
            cidr: type('string')
              .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
              .describe('IPv4 network range CIDR'),
            peer_cloud_account: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
              ),
            'peer_resource_group?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('Azure resource group name of the peered VPC'),
            peer_vpc: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
              ),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 128'))
        .describe('CIDRs to add using a specific peering connection'),
      'delete?': type('string[]')
        .and(type('unknown[] <= 128'))
        .describe(
          "Network CIDRs to remove from the VPC's peering connections' user_peer_network_cidrs",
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
  .input(type({ organization_id: type('string') }))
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
  .input(type({ organization_id: type('string'), organization_vpc_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      'mcp_enabled?': type('boolean').describe(
        'Users can use MCP clients with services and other resources they have access to in this organization.',
      ),
      'mcp_read_only?': type('boolean').describe(
        'MCP connections in this organization are restricted to read-only operations.',
      ),
      'oauth_enabled?': type('boolean').describe(
        'Organization users are able to use OAuth authentication.',
      ),
      'password_auth_enabled?': type('boolean').describe(
        'Organization users are able to use password authentication.',
      ),
      'personal_tokens_enabled?': type('boolean').describe(
        'Organization users can use their personal tokens to access the organization through the Aiven API or other applications.',
      ),
      'personal_tokens_require_allowed_auth_method?': type('boolean').describe(
        'Organization users are able to use personal tokens that were generated from one of the allowed authentication methods.',
      ),
      'saml_allow_external?': type('boolean').describe(
        'Organization users are able to use SAML authentication of other organizations.',
      ),
      'saml_enabled?': type('boolean').describe(
        'Organization users are able to use SAML authentication.',
      ),
      'two_factor_required?': type('boolean').describe(
        '2FA is required to access resources in this organization.',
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
    type({
      organization_id: type('string'),
      'billing_group_name?': type('string').describe(
        'Name of the Billing Group to fetch invoice lines for',
      ),
      ending_date: type('string').describe(
        'Date before which invoice lines should be returned (exclusive)',
      ),
      'service_name?': type('string').describe('Name of the service to fetch invoice lines for'),
      starting_date: type('string').describe(
        'Date after which invoice lines should be returned (inclusive)',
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      recursive: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      organization_id: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
        .describe('New name of the organization'),
      'tier?': type("'business' | 'personal'").describe('An enumeration.'),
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
    type({
      organization_id: type('string'),
      'asset_filters?': type({
        '\\?': type('string').describe(
          'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
        ),
        'actor?': type('string').describe('Actor'),
        'actor_user_id?': type('string').describe('Actor User ID'),
        'billing_group_id?': type('string').describe('Billing Group ID'),
        'project_id?': type('string').describe('Project ID'),
        'service_id?': type('string').describe('Service ID'),
        'unit_id?': type('string').describe('Unit ID'),
      }).describe(
        "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
      ),
      'event_types?': type('string[]').describe(
        "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
      ),
      'from_time?': type('string').describe(
        'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
      ),
      'to_time?': type('string').describe(
        'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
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
    type({
      organization_id: type('string'),
      'asset_filters?': type({
        '\\?': type('string').describe(
          'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
        ),
        'actor?': type('string').describe('Actor'),
        'actor_user_id?': type('string').describe('Actor User ID'),
        'billing_group_id?': type('string').describe('Billing Group ID'),
        'project_id?': type('string').describe('Project ID'),
        'service_id?': type('string').describe('Service ID'),
        'unit_id?': type('string').describe('Unit ID'),
      }).describe(
        "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
      ),
      'cursor?': type('string').describe(
        "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
      ),
      'event_types?': type('string[]').describe(
        "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
      ),
      'from_time?': type('string').describe(
        'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
      ),
      'limit?': type('number.integer >= 30 & number.integer <= 1000').describe(
        'Number of entries per page.',
      ),
      'order_by?': type("'create_time:asc' | 'create_time:desc'").describe(
        "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
      ),
      'to_time?': type('string').describe(
        'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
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
    type({
      organization_id: type('string'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 30 & number.integer <= 999'),
      'resource_name?': type('string'),
      'owner_user_group_id?': type('string'),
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
    type({
      organization_id: type('string'),
      access_data: type({
        acls: type(
          type({
            host: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Acl host'),
            operation: type("'Read' | 'Write'").describe('An enumeration.'),
            permission_type: type("'ALLOW'").describe('An enumeration.'),
            resource_name: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Acl resource name'),
            resource_type: type("'Topic'").describe('An enumeration.'),
          }),
        )
          .array()
          .describe('Acls'),
        project_name: type('string').describe('Project name'),
        service_name: type('string').describe('Service name'),
        username: type('string').describe('The service username assigned to the access'),
      }).describe('access type specific data'),
      access_name: type('string').describe('Label to describe the access'),
      access_type: type("'KAFKA'").describe('An enumeration.'),
      'owner_user_group_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The ID of the group that will own the access'),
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
  .input(type({ organization_id: type('string'), access_id: type('string') }))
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
  .input(type({ organization_id: type('string'), access_id: type('string') }))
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
  .input(type({ organization_id: type('string'), access_id: type('string') }))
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
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      api_client_ip_allowlist: type('string[]').describe('List of allowed IP ranges'),
      api_client_ip_allowlist_enabled: type('boolean').describe(
        'If the IP allowlist is being enforced for this organization',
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
  .input(type({ organization_id: type('string'), 'billing_group_id?': type('string') }))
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
    type({
      organization_id: type('string'),
      'base_port?': type('number.integer >= 10000 & number.integer <= 30000').describe(
        'Valid port number (10000-30000)',
      ),
      billing_group_id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Billing group ID to assign to the project.'),
      'parent_id?': type('string').describe('Organization or unit ID to where to move the project'),
      project_id: type('string')
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('Project ID'),
      tags: type({
        'ANY?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Tag value'),
      }).describe('Tags'),
      'tech_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('Technical contact email'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Technical contact emails'),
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
  .input(type({ organization_id: type('string'), project_id: type('string') }))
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
  .input(type({ organization_id: type('string'), project_id: type('string') }))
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
    type({
      organization_id: type('string'),
      project_id: type('string'),
      'base_port?': type('number.integer >= 10000 & number.integer <= 30000').describe(
        'Valid port number (10000-30000)',
      ),
      'billing_group_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "Billing group ID to assign to the project. It's required when moving projects between organizations",
        ),
      'parent_id?': type('string').describe('Organization or unit ID to where to move the project'),
      'project_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('Project name'),
      'tags?': type({
        'ANY?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Tag value'),
      }).describe('Tags'),
      'tech_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('Technical contact email'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Technical contact emails'),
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
    type({
      organization_id: type('string'),
      project_id: type('string'),
      service_id: type('string'),
      'build_id?': type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(
          'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
        ),
      'component?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("Filter to entries from this component, as in the entries' 'component'."),
      'from_time?': type('string').describe(
        "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
      ),
      'hostname?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
        ),
      'interval_seconds?': type('number.integer >= 1 & number.integer <= 86400').describe(
        'Width of each time bucket in seconds, from 1 to 86400. Defaults to the time window split into 24 buckets, rounded up to whole seconds. A time window needing more than 300 buckets is rejected.',
      ),
      'log_type?': type("'application-build' | 'application-run'").describe(
        'Values of the log_type filter on the project-level and organization-level service logs APIs.',
      ),
      'node_role?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
        ),
      'severity?': type(
        "'emergency' | 'alert' | 'critical' | 'error' | 'warning' | 'notice' | 'info' | 'debug'",
      ).describe('Filter to entries with severity at least as severe as this value.'),
      'to_time?': type('string').describe(
        'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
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
    type({
      organization_id: type('string'),
      project_id: type('string'),
      service_id: type('string'),
      'build_id?': type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(
          'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
        ),
      'component?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("Filter to entries from this component, as in the entries' 'component'."),
      'cursor?': type('string').describe(
        "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'severity', 'log_type', 'build_id', 'hostname', 'node_role', 'component' and 'order_by' ('limit' may still be supplied).",
      ),
      'from_time?': type('string').describe(
        "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
      ),
      'hostname?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
        ),
      'limit?': type('number.integer >= 30 & number.integer <= 1000').describe(
        'Number of entries per page.',
      ),
      'log_type?': type("'application-build' | 'application-run'").describe(
        'Values of the log_type filter on the project-level and organization-level service logs APIs.',
      ),
      'node_role?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
        ),
      'order_by?': type("'log_time:asc' | 'log_time:desc'").describe(
        "Sort order in 'column:direction' form. Only 'log_time:asc' and 'log_time:desc' are supported. Defaults to 'log_time:desc'. Mutually exclusive with 'cursor'.",
      ),
      'severity?': type(
        "'emergency' | 'alert' | 'critical' | 'error' | 'warning' | 'notice' | 'info' | 'debug'",
      ).describe('Filter to entries with severity at least as severe as this value.'),
      'to_time?': type('string').describe(
        'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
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
    type({
      organization_id: type('string'),
      user_email: type('string'),
      'action?': type("'accept'").describe('Action to be performed on the invitation'),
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
  .input(type({ organization_id: type('string'), user_email: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdInvitation = os
  .route({
    method: 'GET',
    path: '/organization/{organization_id}/invitation',
    tags: ['Organizations'],
    summary: 'List user invitations to the organization',
    successDescription: 'Response',
  })
  .input(type({ organization_id: type('string') }))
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
    type({
      organization_id: type('string'),
      user_email: type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('User Email'),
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
    type({
      organization_id: type('string'),
      project_id: type('string'),
      'asset_filters?': type({
        '\\?': type('string').describe(
          'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
        ),
        'actor?': type('string').describe('Actor'),
        'actor_user_id?': type('string').describe('Actor User ID'),
        'service_id?': type('string').describe('Service ID'),
      }).describe(
        "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
      ),
      'event_types?': type('string[]').describe(
        "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
      ),
      'from_time?': type('string').describe(
        'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
      ),
      'to_time?': type('string').describe(
        'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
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
    type({
      organization_id: type('string'),
      project_id: type('string'),
      'asset_filters?': type({
        '\\?': type('string').describe(
          'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
        ),
        'actor?': type('string').describe('Actor'),
        'actor_user_id?': type('string').describe('Actor User ID'),
        'service_id?': type('string').describe('Service ID'),
      }).describe(
        "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
      ),
      'cursor?': type('string').describe(
        "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
      ),
      'event_types?': type('string[]').describe(
        "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
      ),
      'from_time?': type('string').describe(
        'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
      ),
      'limit?': type('number.integer >= 30 & number.integer <= 1000').describe(
        'Number of entries per page.',
      ),
      'order_by?': type("'create_time:asc' | 'create_time:desc'").describe(
        "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
      ),
      'to_time?': type('string').describe(
        'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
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
  .input(type({ organization_id: type('string') }))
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
      type({
        organization_id: type('string'),
        vcs_integration_id: type('string'),
        remote_repository_id: type('string'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 30 & number.integer <= 100'),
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
      type({
        organization_id: type('string'),
        vcs_integration_id: type('string'),
        remote_repository_id: type('string'),
        commit_sha: type('string'),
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
      type({
        organization_id: type('string'),
        vcs_integration_id: type('string'),
        remote_repository_id: type('string'),
        commit_sha: type('string'),
        branch: type('string').describe('Branch name'),
        file_path: type('string').describe('File path'),
        repository_url: type('string').describe('Repository URL'),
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
      type({
        organization_id: type('string'),
        vcs_integration_id: type('string'),
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 30 & number.integer <= 100'),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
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
    type({
      organization_id: type('string'),
      resource_type: type("'project' | 'organization' | 'organization_unit'"),
      resource_id: type('string'),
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
    type({
      organization_id: type('string'),
      resource_type: type("'project' | 'organization' | 'organization_unit'"),
      resource_id: type('string'),
      permissions: type(
        type({
          permissions: type('string[]').describe('List of roles'),
          principal_id: type('string').describe('ID of the principal'),
          principal_type: type("'user' | 'user_group'").describe('An enumeration.'),
        }),
      )
        .array()
        .describe('List of roles to set'),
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
    type({
      organization_id: type('string'),
      resource_type: type("'project' | 'organization' | 'organization_unit'"),
      resource_id: type('string'),
      'operation?': type("'grant' | 'set' | 'revoke'").describe('An enumeration.'),
      permissions: type(
        type({
          permissions: type('string[]').describe('List of roles'),
          principal_id: type('string').describe('ID of the principal'),
          principal_type: type("'user' | 'user_group'").describe('An enumeration.'),
        }),
      )
        .array()
        .describe('List of roles to adjust'),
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
  .input(type({ organization_id: type('string'), project: type('string') }))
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
    type({
      organization_id: type('string'),
      project: type('string'),
      'environment?': type('string').describe(
        "Ignored today; the project's environment is resolved server-side.",
      ),
      model: type('string').describe('LLM model handle'),
      name: type('string').describe('Agent name'),
      'system_instructions?': type('string').describe('System instructions for the agent'),
      'tool_ids?': type('string[]').describe('Tool IDs to attach (from MCP integration tools)'),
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
    type({
      organization_id: type('string'),
      project: type('string'),
      agent_id: type('string'),
      cron_expr: type('string').describe('Cron expression (5-field)'),
      'enabled?': type('boolean').describe('Whether the schedule starts active'),
      'environment?': type('string').describe(
        "Ignored today; the project's environment is resolved server-side.",
      ),
      name: type('string').describe('Schedule name'),
      prompt: type('string').describe('Prompt sent to the agent on each run'),
      'timezone?': type('string').describe('IANA timezone'),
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
      type({
        organization_id: type('string'),
        project: type('string'),
        agent_id: type('string'),
        schedule_id: type('string'),
        'cron_expr?': type('string').describe('Updated cron expression'),
        'enabled?': type('boolean').describe('Enable or disable the schedule'),
        'environment?': type('string').describe(
          "Ignored today; the project's environment is resolved server-side.",
        ),
        'name?': type('string').describe('Updated schedule name'),
        'prompt?': type('string').describe('Updated prompt'),
        'timezone?': type('string').describe('Updated IANA timezone'),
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
    type({
      organization_id: type('string'),
      project: type('string'),
      agent_id: type('string'),
      'environment?': type('string').describe(
        "Ignored today; the project's environment is resolved server-side.",
      ),
      'model?': type('string').describe('Updated model handle'),
      'name?': type('string').describe('Updated agent name'),
      'system_instructions?': type('string').describe('Updated system instructions'),
      'tool_ids?': type('string[]').describe(
        'Updated tool IDs to attach (from MCP integration tools)',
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
      type({
        organization_id: type('string'),
        project: type('string'),
        environment: type('string'),
        catalog_type: type('string').describe('Catalog integration type identifier'),
        'credentials?': type({ 'ANY?': type('string').describe('Credential value') }).describe(
          'Credential values keyed by catalog field name',
        ),
        'custom_url?': type('string').describe(
          'Custom MCP server URL (for non-catalog integrations)',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Unique instance name'),
        'read_only?': type('boolean').describe('Read-only mode'),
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
  .input(type({ organization_id: type('string'), project: type('string') }))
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
      type({
        organization_id: type('string'),
        project: type('string'),
        agent_id: type('string'),
        session_id: type('string'),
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
      type({
        organization_id: type('string'),
        project: type('string'),
        agent_id: type('string'),
        session_id: type('string'),
        'environment?': type('string').describe(
          "Ignored today; the project's environment is resolved server-side.",
        ),
        message: type('string').describe('User message text'),
        'stream?': type('boolean').describe('Stream the response as Server-Sent Events'),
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
    type({
      organization_id: type('string'),
      project: type('string'),
      agent_id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      organization_id: type('string'),
      project: type('string'),
      agent_id: type('string'),
      'environment?': type('string').describe(
        "Ignored today; the project's environment is resolved server-side.",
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
    type({
      organization_id: type('string'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 30 & number.integer <= 999'),
      'source_project_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
      ),
      'source_service_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
      ),
      'destination_project_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
      ),
      'destination_service_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
      ),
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
    type({
      organization_id: type('string'),
      'auto_validation_delay_days?': type('number.integer >= 1').describe(
        'Days before automatic validation (defaults to 7)',
      ),
      destination_project_name: type('string').describe('Destination project name'),
      destination_service_name: type('string').describe('Destination service name'),
      source_project_name: type('string').describe('Source project name'),
      source_service_name: type('string').describe('Source service name'),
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
  .input(
    type({
      organization_id: type('string'),
      step_id: type('string').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
    }),
  )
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
  .input(
    type({
      organization_id: type('string'),
      step_id: type('string').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
    }),
  )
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
    type({
      organization_id: type('string'),
      step_id: type('string').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
      'auto_validation_delay_days?': type('number.integer >= 1').describe(
        'Days before automatic validation',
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
  .input(type({ organization_id: type('string'), member_user_id: type('string') }))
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
  .input(type({ organization_id: type('string'), member_user_id: type('string') }))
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
  .input(type({ organization_id: type('string'), member_user_id: type('string') }))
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
  .input(type({ organization_id: type('string'), member_user_id: type('string') }))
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
  .input(type({ organization_id: type('string'), member_user_id: type('string') }))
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
    type({
      organization_id: type('string'),
      member_user_id: type('string'),
      'city?': type('string')
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('City'),
      'country?': type('string').describe('Country'),
      'department?': type('string').describe('Department'),
      'is_super_admin?': type('boolean').describe(
        'Alters super admin state of the organization user',
      ),
      'job_title?': type('string').describe('Job Title'),
      'real_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Real Name'),
      'state?': type("'active' | 'deactivated' | 'deleted'").describe('An enumeration.'),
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
    type({
      organization_id: type('string'),
      'include_application_users?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .input(type({ organization_id: type('string'), member_user_id: type('string') }))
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
    type({
      organization_id: type('string'),
      member_user_id: type('string'),
      token_prefix: type('string'),
    }),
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
  .input(type({ organization_id: type('string'), member_user_id: type('string') }))
  .output(OrganizationUserTokensListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
