import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountAttachPaymentMethodResponseSchema,
  AccountAuthenticationMethodCreateResponseSchema,
  AccountAuthenticationMethodDeleteResponseSchema,
  AccountAuthenticationMethodGetResponseSchema,
  AccountAuthenticationMethodUpdateResponseSchema,
  AccountAuthenticationMethodsListResponseSchema,
  AccountBillingGroupListResponseSchema,
  AccountCreateRequestBodySchema,
  AccountCreateResponseSchema,
  AccountDeleteResponseSchema,
  AccountEventListResponseSchema,
  AccountGetResponseSchema,
  AccountListResponseSchema,
  AccountMoveResponseSchema,
  AccountPaymentMethodDeleteResponseSchema,
  AccountPaymentMethodsListResponseSchema,
  AccountProjectsListResponseSchema,
  AccountProjectsTeamsListResponseSchema,
  AccountTeamCreateResponseSchema,
  AccountTeamDeleteResponseSchema,
  AccountTeamGetResponseSchema,
  AccountTeamInvitesListResponseSchema,
  AccountTeamListResponseSchema,
  AccountTeamMemberCancelInviteResponseSchema,
  AccountTeamMemberVerifyInviteResponseSchema,
  AccountTeamMembersDeleteResponseSchema,
  AccountTeamMembersInviteResponseSchema,
  AccountTeamMembersListResponseSchema,
  AccountTeamProjectAssociateResponseSchema,
  AccountTeamProjectAssociationUpdateResponseSchema,
  AccountTeamProjectDisassociateResponseSchema,
  AccountTeamProjectListResponseSchema,
  AccountTeamUpdateResponseSchema,
  AccountUpdateResponseSchema,
  AccountUserProjectsListResponseSchema,
  AccountUserTeamsListResponseSchema,
  AccountUsersSearchResponseSchema,
  MySQLAccountQueryOptimizeResponseSchema,
  PGAccountQueryOptimizeResponseSchema,
} from '../components'

export const getAccountAccountIdPaymentMethods = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/payment_methods',
    tags: ['Account'],
    summary: 'List credit cards attached as a payment method to the account',
    description:
      '<p>The API endpoint /v1/account/{account_id}/payment_methods is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-07-17.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountPaymentMethodsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAccountIdPaymentMethods = os
  .route({
    method: 'POST',
    path: '/account/{account_id}/payment_methods',
    tags: ['Account'],
    summary: 'Attach payment method for account',
    description:
      '<p>The API endpoint /v1/account/{account_id}/payment_methods is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-07-17.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountAttachPaymentMethodResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdAuthentication = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/authentication',
    tags: ['Account'],
    summary: 'List authentication methods',
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountAuthenticationMethodsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAccountIdAuthentication = os
  .route({
    method: 'POST',
    path: '/account/{account_id}/authentication',
    tags: ['Account'],
    summary: 'Create a new authentication method',
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      'auth_token_extend_when_used?': type('boolean').describe(
        'Extend authentication token validity when used',
      ),
      'auth_token_max_age_seconds?': type(
        'number.integer >= 300 & number.integer <= 1296000',
      ).describe('Auth Token Max Age Seconds'),
      authentication_method_name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Authentication Method Name'),
      authentication_method_type: type("'internal' | 'saml'").describe('An enumeration.'),
      'auto_join_team_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
        ),
      'auto_join_user_group_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'Automatically add users to a group, when user signs up using this authentication method',
        ),
      'linked_domains?': type(
        type({
          domain_id: type('string')
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
            .describe('Domain ID'),
        }),
      )
        .array()
        .describe('Linked Domains'),
      'saml_assertion_signed_enabled?': type('boolean').describe(
        "Set to 'true' to enable WantAssertionsSigned",
      ),
      'saml_authn_requests_signed_enabled?': type('boolean').describe(
        "Set to 'true' to enable AuthnRequestsSigned",
      ),
      'saml_certificate?': type('string')
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
        .describe("Identity provider's certificate"),
      'saml_digest_algorithm?': type("'sha1' | 'sha256' | 'sha384' | 'sha512'").describe(
        'An enumeration.',
      ),
      'saml_entity_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Saml Entity ID'),
      'saml_field_mapping?': type({
        'email?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Field name for user email'),
        'first_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Field name for user's first name"),
        'groups?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
          ),
        'identity?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
          ),
        'last_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Field name for user's lastname"),
        'real_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
          ),
      }).describe('SAMLFieldMapping'),
      'saml_idp_login_allowed?': type('boolean').describe(
        "Set to 'true' to enable IdP initiated login",
      ),
      'saml_idp_url?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Saml Idp Url'),
      'saml_join_groups?': type('boolean').describe('SAML join groups enabled'),
      'saml_requested_authn_context_enabled?': type('boolean').describe(
        "Set to 'false' to disable RequestedAuthnContext",
      ),
      'saml_signature_algorithm?': type(
        "'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'",
      ).describe('An enumeration.'),
      'saml_variant?': type("'adfs'").describe('An enumeration.'),
      'scim_enabled?': type('boolean').describe('SCIM enabled'),
    }),
  )
  .output(AccountAuthenticationMethodCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdAuthenticationAccountAuthenticationMethodId = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/authentication/{account_authentication_method_id}',
    tags: ['Account'],
    summary: 'Get details of a single authentication method',
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), account_authentication_method_id: type('string') }))
  .output(AccountAuthenticationMethodGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountAccountIdAuthenticationAccountAuthenticationMethodId = os
  .route({
    method: 'PUT',
    path: '/account/{account_id}/authentication/{account_authentication_method_id}',
    tags: ['Account'],
    summary: 'Update authentication method',
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      account_authentication_method_id: type('string'),
      'auth_token_extend_when_used?': type('boolean').describe(
        'Extend authentication token validity when used',
      ),
      'auth_token_max_age_seconds?': type(
        'number.integer >= 300 & number.integer <= 1296000',
      ).describe('Auth Token Max Age Seconds'),
      'authentication_method_enabled?': type('boolean').describe(
        'If true, authentication method can be used to access account/projects in account. If false, authentication method can still be used to sign in',
      ),
      'authentication_method_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Authentication Method Name'),
      'auto_join_team_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
        ),
      'auto_join_user_group_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'Automatically add users to a group, when user signs up using this authentication method',
        ),
      'saml_assertion_signed_enabled?': type('boolean').describe(
        "Set to 'true' to enable WantAssertionsSigned",
      ),
      'saml_authn_requests_signed_enabled?': type('boolean').describe(
        "Set to 'true' to enable AuthnRequestsSigned",
      ),
      'saml_certificate?': type('string')
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
        .describe("Identity provider's certificate"),
      'saml_digest_algorithm?': type("'sha1' | 'sha256' | 'sha384' | 'sha512'").describe(
        'An enumeration.',
      ),
      'saml_entity_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Saml Entity ID'),
      'saml_field_mapping?': type({
        'email?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Field name for user email'),
        'first_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Field name for user's first name"),
        'groups?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
          ),
        'identity?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
          ),
        'last_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Field name for user's lastname"),
        'real_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
          ),
      }).describe('SAMLFieldMapping'),
      'saml_idp_login_allowed?': type('boolean').describe(
        "Set to 'true' to enable IdP initiated login",
      ),
      'saml_idp_url?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Saml Idp Url'),
      'saml_join_groups?': type('boolean').describe('SAML join groups enabled'),
      'saml_requested_authn_context_enabled?': type('boolean').describe(
        "Set to 'false' to disable RequestedAuthnContext",
      ),
      'saml_signature_algorithm?': type(
        "'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'",
      ).describe('An enumeration.'),
      'saml_variant?': type("'adfs'").describe('An enumeration.'),
      'scim_enabled?': type('boolean').describe('SCIM enabled'),
    }),
  )
  .output(AccountAuthenticationMethodUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccountIdAuthenticationAccountAuthenticationMethodId = os
  .route({
    method: 'DELETE',
    path: '/account/{account_id}/authentication/{account_authentication_method_id}',
    tags: ['Account'],
    summary: 'Delete authentication method',
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), account_authentication_method_id: type('string') }))
  .output(AccountAuthenticationMethodDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdBillingGroup = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/billing-group',
    tags: ['Account'],
    summary: 'List account billing groups',
    description:
      '<p>The API endpoint /v1/account/{account_id}/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountBillingGroupListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'List accounts you have access to',
    successDescription: 'Response',
  })
  .output(AccountListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccount = os
  .route({
    method: 'POST',
    path: '/account',
    tags: ['Account'],
    summary: 'Create a new account',
    successDescription: 'Response',
  })
  .input(AccountCreateRequestBodySchema)
  .output(AccountCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountId = os
  .route({
    method: 'GET',
    path: '/account/{account_id}',
    tags: ['Account'],
    summary: 'Get account details',
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountAccountId = os
  .route({
    method: 'PUT',
    path: '/account/{account_id}',
    tags: ['Account'],
    summary: 'Update existing account',
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      'account_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
        .describe('Account name'),
      'primary_billing_group_id?': type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('Billing group ID'),
    }),
  )
  .output(AccountUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccountId = os
  .route({
    method: 'DELETE',
    path: '/account/{account_id}',
    tags: ['Account'],
    summary: 'Delete empty account',
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdEvents = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/events',
    tags: ['Account'],
    summary: 'List account events',
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountEventListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountAccountIdParentAccount = os
  .route({
    method: 'PUT',
    path: '/account/{account_id}/parent_account',
    tags: ['Account'],
    summary: 'Move an existing organization unit',
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      parent_account_id: type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Account ID'),
    }),
  )
  .output(AccountMoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccountIdPaymentMethodCardId = os
  .route({
    method: 'DELETE',
    path: '/account/{account_id}/payment_method/{card_id}',
    tags: ['Account'],
    summary: 'Delete credit card attached to the account as a payment method',
    description:
      '<p>The API endpoint /v1/account/{account_id}/payment_method/{card_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-card/{payment_method_id} instead. It will be removed on 2026-07-17.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), card_id: type('string') }))
  .output(AccountPaymentMethodDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdProjects = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/projects',
    tags: ['Account'],
    summary: 'List projects belonging to account',
    description:
      '<p>The API endpoint /v1/account/{account_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountProjectsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdProjectProjectNameTeams = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/project/{project_name}/teams',
    tags: ['Account'],
    summary: 'List account teams associated to a project',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/project/{project_name}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), project_name: type('string') }))
  .output(AccountProjectsTeamsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdTeams = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/teams',
    tags: ['Account'],
    summary: 'List teams belonging to an account',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountTeamListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAccountIdTeams = os
  .route({
    method: 'POST',
    path: '/account/{account_id}/teams',
    tags: ['Account'],
    summary: 'Create a new team',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-03-11.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string') }))
  .output(AccountTeamCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdTeamTeamId = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/team/{team_id}',
    tags: ['Account'],
    summary: 'Get details for a single team',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), team_id: type('string') }))
  .output(AccountTeamGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountAccountIdTeamTeamId = os
  .route({
    method: 'PUT',
    path: '/account/{account_id}/team/{team_id}',
    tags: ['Account'],
    summary: 'Update team details',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      team_id: type('string'),
      team_name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Team name'),
    }),
  )
  .output(AccountTeamUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccountIdTeamTeamId = os
  .route({
    method: 'DELETE',
    path: '/account/{account_id}/team/{team_id}',
    tags: ['Account'],
    summary: 'Delete a team',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), team_id: type('string') }))
  .output(AccountTeamDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdTeamTeamIdInvites = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/team/{team_id}/invites',
    tags: ['Account'],
    summary: 'List pending invites',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/invites is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-05-21.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), team_id: type('string') }))
  .output(AccountTeamInvitesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccountIdTeamTeamIdInvitesUserEmail = os
  .route({
    method: 'DELETE',
    path: '/account/{account_id}/team/{team_id}/invites/{user_email}',
    tags: ['Account'],
    summary: 'Cancel pending user invite',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/invites/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/{user_email} instead. It will be removed on 2026-05-21.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), team_id: type('string'), user_email: type('string') }))
  .output(AccountTeamMemberCancelInviteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAccountIdInviteInviteVerificationCode = os
  .route({
    method: 'POST',
    path: '/account/{account_id}/invite/{invite_verification_code}',
    tags: ['Account'],
    summary: 'Confirm account team invite',
    description:
      '<p>The API endpoint /v1/account/{account_id}/invite/{invite_verification_code} is deprecated and will be removed on 2026-03-23.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), invite_verification_code: type('string') }))
  .output(AccountTeamMemberVerifyInviteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccountIdTeamTeamIdMemberUserId = os
  .route({
    method: 'DELETE',
    path: '/account/{account_id}/team/{team_id}/member/{user_id}',
    tags: ['Account'],
    summary: 'Remove a member from the team',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/member/{user_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id}/members instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), team_id: type('string'), user_id: type('string') }))
  .output(AccountTeamMembersDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdTeamTeamIdMembers = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/team/{team_id}/members',
    tags: ['Account'],
    summary: 'List members of a single team',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/members is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id}/members instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), team_id: type('string') }))
  .output(AccountTeamMembersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAccountIdTeamTeamIdMembers = os
  .route({
    method: 'POST',
    path: '/account/{account_id}/team/{team_id}/members',
    tags: ['Account'],
    summary: 'Invite a new member to join the team',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/members is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id} instead. It will be removed on 2026-03-23.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), team_id: type('string') }))
  .output(AccountTeamMembersInviteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAccountIdTeamTeamIdProjectProject = os
  .route({
    method: 'POST',
    path: '/account/{account_id}/team/{team_id}/project/{project}',
    tags: ['Account'],
    summary: 'Associate team to a project',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-03-23.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      team_id: type('string'),
      project: type('string'),
      team_type: type
        .enumerated(
          'admin',
          'operator',
          'developer',
          'read_only',
          'project:ai_gateway_keys:read',
          'project:ai_gateway_keys:write',
          'project:integrations:read',
          'project:integrations:write',
          'project:networking:read',
          'project:networking:write',
          'project:permissions:read',
          'service:configuration:write',
          'service:logs:read',
          'project:services:read',
          'project:services:write',
          'project:audit_logs:read',
          'project:event_logs:read',
          'service:data:write',
          'service:secrets:read',
          'service:users:write',
          'service:metrics:read',
          'application:access:connect',
          'role:project:admin',
          'role:project:manager',
          'role:project:read',
          'role:services:maintenance',
          'role:services:recover',
          'organization:projects:write',
          'organization:billing:read',
          'organization:billing:write',
          'organization:event_logs:read',
          'organization:users:read',
          'organization:users:write',
          'organization:app_users:write',
          'organization:groups:read',
          'organization:groups:write',
          'organization:domains:write',
          'organization:networking:read',
          'organization:networking:write',
          'organization:sustainability:read',
          'role:organization:admin',
        )
        .describe('Team type (permission level)'),
    }),
  )
  .output(AccountTeamProjectAssociateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountAccountIdTeamTeamIdProjectProject = os
  .route({
    method: 'PUT',
    path: '/account/{account_id}/team/{team_id}/project/{project}',
    tags: ['Account'],
    summary: 'Update team-project association',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      team_id: type('string'),
      project: type('string'),
      'team_type?': type
        .enumerated(
          'admin',
          'operator',
          'developer',
          'read_only',
          'project:ai_gateway_keys:read',
          'project:ai_gateway_keys:write',
          'project:integrations:read',
          'project:integrations:write',
          'project:networking:read',
          'project:networking:write',
          'project:permissions:read',
          'service:configuration:write',
          'service:logs:read',
          'project:services:read',
          'project:services:write',
          'project:audit_logs:read',
          'project:event_logs:read',
          'service:data:write',
          'service:secrets:read',
          'service:users:write',
          'service:metrics:read',
          'application:access:connect',
          'role:project:admin',
          'role:project:manager',
          'role:project:read',
          'role:services:maintenance',
          'role:services:recover',
          'organization:projects:write',
          'organization:billing:read',
          'organization:billing:write',
          'organization:event_logs:read',
          'organization:users:read',
          'organization:users:write',
          'organization:app_users:write',
          'organization:groups:read',
          'organization:groups:write',
          'organization:domains:write',
          'organization:networking:read',
          'organization:networking:write',
          'organization:sustainability:read',
          'role:organization:admin',
        )
        .describe('Team type (permission level)'),
    }),
  )
  .output(AccountTeamProjectAssociationUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccountIdTeamTeamIdProjectProject = os
  .route({
    method: 'DELETE',
    path: '/account/{account_id}/team/{team_id}/project/{project}',
    tags: ['Account'],
    summary: 'Disassociate team from a project',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), team_id: type('string'), project: type('string') }))
  .output(AccountTeamProjectDisassociateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdTeamTeamIdProjects = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/team/{team_id}/projects',
    tags: ['Account'],
    summary: 'List projects associated to a team',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), team_id: type('string') }))
  .output(AccountTeamProjectListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdUserUserIdProjects = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/user/{user_id}/projects',
    tags: ['Account'],
    summary: 'List projects associated with this account that user has access to',
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), user_id: type('string') }))
  .output(AccountUserProjectsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccountIdUserUserIdTeams = os
  .route({
    method: 'GET',
    path: '/account/{account_id}/user/{user_id}/teams',
    tags: ['Account'],
    summary: 'List all teams for user',
    description:
      '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/user/{user_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user/{member_user_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ account_id: type('string'), user_id: type('string') }))
  .output(AccountUserTeamsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAccountIdUsersSearch = os
  .route({
    method: 'POST',
    path: '/account/{account_id}/users/search',
    tags: ['Account'],
    summary: 'List/search users who are members of any team on this account',
    description:
      '<p>The API endpoint /v1/account/{account_id}/users/search is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user instead. It will be removed on 2026-10-03.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      'limit?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Maximum number of results to return',
      ),
      'order_by?': type(
        "'user_email:asc' | 'user_email:desc' | 'user_id:asc' | 'user_id:desc' | 'real_name:asc' | 'real_name:desc'",
      ).describe('Sorting criteria; desc is descending order and asc ascending'),
      'query?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Very simple filtering is used; a single word is recommended'),
    }),
  )
  .output(AccountUsersSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAccountIdMysqlQueryOptimize = os
  .route({
    method: 'POST',
    path: '/account/{account_id}/mysql/query/optimize',
    tags: ['Service:_MySQL'],
    summary: 'Get optimization recommendations for a query',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      'do_not_store?': type('boolean').describe('Do not store details'),
      flags: type('string[]').describe('Optimization flags'),
      mysql_version: type(
        "'5.0' | '5.1' | '5.5' | '5.6' | '5.7' | '8.0' | '8.1' | '8.2' | '8.3' | '8.4'",
      ).describe('An enumeration.'),
      query: type('string').describe('Query'),
      'schema_metadata?': type('string').describe('Schema metadata'),
    }),
  )
  .output(MySQLAccountQueryOptimizeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAccountIdPgQueryOptimize = os
  .route({
    method: 'POST',
    path: '/account/{account_id}/pg/query/optimize',
    tags: ['Service:_PostgreSQL'],
    summary: 'Get query optimization recommendations for a query',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    type({
      account_id: type('string'),
      'do_not_store?': type('boolean').describe('Do not store details'),
      flags: type('string[]').describe('Optimization flags'),
      pg_version: type(
        "'18' | '17' | '16' | '15' | '14' | '13' | '12' | '11' | '10' | '9' | '8' | '7'",
      ).describe('An enumeration.'),
      query: type('string').describe('Query'),
      'schema_metadata?': type('string').describe('Schema metadata'),
    }),
  )
  .output(PGAccountQueryOptimizeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
