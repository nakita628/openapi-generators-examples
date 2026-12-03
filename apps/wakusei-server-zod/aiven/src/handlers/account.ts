import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ account_id: z.string() }))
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
  .input(z.object({ account_id: z.string() }))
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
  .input(z.object({ account_id: z.string() }))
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
    z.object({
      account_id: z.string(),
      auth_token_extend_when_used: z
        .boolean()
        .default(true)
        .meta({ description: 'Extend authentication token validity when used' })
        .exactOptional(),
      auth_token_max_age_seconds: z
        .int()
        .min(300)
        .max(1296000)
        .default(36000)
        .meta({ description: 'Auth Token Max Age Seconds' })
        .exactOptional(),
      authentication_method_name: z
        .string()
        .max(128)
        .meta({ description: 'Authentication Method Name' }),
      authentication_method_type: z
        .enum(['internal', 'saml'])
        .meta({ description: 'An enumeration.' }),
      auto_join_team_id: z
        .string()
        .max(32)
        .meta({
          description:
            'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
        })
        .exactOptional(),
      auto_join_user_group_id: z
        .string()
        .max(36)
        .meta({
          description:
            'Automatically add users to a group, when user signs up using this authentication method',
        })
        .exactOptional(),
      linked_domains: z
        .array(z.object({ domain_id: z.string().max(36).meta({ description: 'Domain ID' }) }))
        .meta({ description: 'Linked Domains' })
        .exactOptional(),
      saml_assertion_signed_enabled: z
        .boolean()
        .meta({ description: "Set to 'true' to enable WantAssertionsSigned" })
        .exactOptional(),
      saml_authn_requests_signed_enabled: z
        .boolean()
        .meta({ description: "Set to 'true' to enable AuthnRequestsSigned" })
        .exactOptional(),
      saml_certificate: z
        .string()
        .max(16384)
        .meta({ description: "Identity provider's certificate" })
        .exactOptional(),
      saml_digest_algorithm: z
        .enum(['sha1', 'sha256', 'sha384', 'sha512'])
        .default('sha256')
        .meta({ description: 'An enumeration.' })
        .exactOptional(),
      saml_entity_id: z.string().max(2048).meta({ description: 'Saml Entity ID' }).exactOptional(),
      saml_field_mapping: z
        .object({
          email: z
            .string()
            .max(256)
            .default('email')
            .meta({ description: 'Field name for user email' })
            .exactOptional(),
          first_name: z
            .string()
            .max(256)
            .default('first_name')
            .meta({ description: "Field name for user's first name" })
            .exactOptional(),
          groups: z
            .string()
            .max(256)
            .default('groups')
            .meta({
              description:
                "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
            })
            .exactOptional(),
          identity: z
            .string()
            .max(256)
            .default('email')
            .meta({
              description:
                "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
            })
            .exactOptional(),
          last_name: z
            .string()
            .max(256)
            .default('last_name')
            .meta({ description: "Field name for user's lastname" })
            .exactOptional(),
          real_name: z
            .string()
            .max(256)
            .meta({
              description:
                "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
            })
            .exactOptional(),
        })
        .meta({ description: 'SAMLFieldMapping' })
        .exactOptional(),
      saml_idp_login_allowed: z
        .boolean()
        .default(false)
        .meta({ description: "Set to 'true' to enable IdP initiated login" })
        .exactOptional(),
      saml_idp_url: z.string().max(2048).meta({ description: 'Saml Idp Url' }).exactOptional(),
      saml_join_groups: z
        .boolean()
        .default(false)
        .meta({ description: 'SAML join groups enabled' })
        .exactOptional(),
      saml_requested_authn_context_enabled: z
        .boolean()
        .meta({ description: "Set to 'false' to disable RequestedAuthnContext" })
        .exactOptional(),
      saml_signature_algorithm: z
        .enum(['rsa-sha1', 'dsa-sha1', 'rsa-sha256', 'rsa-sha384', 'rsa-sha512'])
        .default('rsa-sha256')
        .meta({ description: 'An enumeration.' })
        .exactOptional(),
      saml_variant: z.literal('adfs').meta({ description: 'An enumeration.' }).exactOptional(),
      scim_enabled: z
        .boolean()
        .default(false)
        .meta({ description: 'SCIM enabled' })
        .exactOptional(),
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
  .input(z.object({ account_id: z.string(), account_authentication_method_id: z.string() }))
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
    z.object({
      account_id: z.string(),
      account_authentication_method_id: z.string(),
      auth_token_extend_when_used: z
        .boolean()
        .meta({ description: 'Extend authentication token validity when used' })
        .exactOptional(),
      auth_token_max_age_seconds: z
        .int()
        .min(300)
        .max(1296000)
        .meta({ description: 'Auth Token Max Age Seconds' })
        .exactOptional(),
      authentication_method_enabled: z
        .boolean()
        .meta({
          description:
            'If true, authentication method can be used to access account/projects in account. If false, authentication method can still be used to sign in',
        })
        .exactOptional(),
      authentication_method_name: z
        .string()
        .max(128)
        .meta({ description: 'Authentication Method Name' })
        .exactOptional(),
      auto_join_team_id: z
        .string()
        .max(32)
        .meta({
          description:
            'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
        })
        .exactOptional(),
      auto_join_user_group_id: z
        .string()
        .max(36)
        .meta({
          description:
            'Automatically add users to a group, when user signs up using this authentication method',
        })
        .exactOptional(),
      saml_assertion_signed_enabled: z
        .boolean()
        .meta({ description: "Set to 'true' to enable WantAssertionsSigned" })
        .exactOptional(),
      saml_authn_requests_signed_enabled: z
        .boolean()
        .meta({ description: "Set to 'true' to enable AuthnRequestsSigned" })
        .exactOptional(),
      saml_certificate: z
        .string()
        .max(16384)
        .meta({ description: "Identity provider's certificate" })
        .exactOptional(),
      saml_digest_algorithm: z
        .enum(['sha1', 'sha256', 'sha384', 'sha512'])
        .default('sha256')
        .meta({ description: 'An enumeration.' })
        .exactOptional(),
      saml_entity_id: z.string().max(2048).meta({ description: 'Saml Entity ID' }).exactOptional(),
      saml_field_mapping: z
        .object({
          email: z
            .string()
            .max(256)
            .default('email')
            .meta({ description: 'Field name for user email' })
            .exactOptional(),
          first_name: z
            .string()
            .max(256)
            .default('first_name')
            .meta({ description: "Field name for user's first name" })
            .exactOptional(),
          groups: z
            .string()
            .max(256)
            .default('groups')
            .meta({
              description:
                "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
            })
            .exactOptional(),
          identity: z
            .string()
            .max(256)
            .default('email')
            .meta({
              description:
                "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
            })
            .exactOptional(),
          last_name: z
            .string()
            .max(256)
            .default('last_name')
            .meta({ description: "Field name for user's lastname" })
            .exactOptional(),
          real_name: z
            .string()
            .max(256)
            .meta({
              description:
                "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
            })
            .exactOptional(),
        })
        .meta({ description: 'SAMLFieldMapping' })
        .exactOptional(),
      saml_idp_login_allowed: z
        .boolean()
        .meta({ description: "Set to 'true' to enable IdP initiated login" })
        .exactOptional(),
      saml_idp_url: z.string().max(2048).meta({ description: 'Saml Idp Url' }).exactOptional(),
      saml_join_groups: z
        .boolean()
        .meta({ description: 'SAML join groups enabled' })
        .exactOptional(),
      saml_requested_authn_context_enabled: z
        .boolean()
        .meta({ description: "Set to 'false' to disable RequestedAuthnContext" })
        .exactOptional(),
      saml_signature_algorithm: z
        .enum(['rsa-sha1', 'dsa-sha1', 'rsa-sha256', 'rsa-sha384', 'rsa-sha512'])
        .default('rsa-sha256')
        .meta({ description: 'An enumeration.' })
        .exactOptional(),
      saml_variant: z.literal('adfs').meta({ description: 'An enumeration.' }).exactOptional(),
      scim_enabled: z.boolean().meta({ description: 'SCIM enabled' }).exactOptional(),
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
  .input(z.object({ account_id: z.string(), account_authentication_method_id: z.string() }))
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
  .input(z.object({ account_id: z.string() }))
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
  .input(z.object({ account_id: z.string() }))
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
    z.object({
      account_id: z.string(),
      account_name: z.string().max(83).meta({ description: 'Account name' }).exactOptional(),
      primary_billing_group_id: z
        .string()
        .length(36)
        .meta({ description: 'Billing group ID' })
        .exactOptional(),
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
  .input(z.object({ account_id: z.string() }))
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
  .input(z.object({ account_id: z.string() }))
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
    z.object({
      account_id: z.string(),
      parent_account_id: z.string().max(36).meta({ description: 'Account ID' }),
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
  .input(z.object({ account_id: z.string(), card_id: z.string() }))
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
  .input(z.object({ account_id: z.string() }))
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
  .input(z.object({ account_id: z.string(), project_name: z.string() }))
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
  .input(z.object({ account_id: z.string() }))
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
  .input(z.object({ account_id: z.string() }))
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
  .input(z.object({ account_id: z.string(), team_id: z.string() }))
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
    z.object({
      account_id: z.string(),
      team_id: z.string(),
      team_name: z.string().max(128).meta({ description: 'Team name' }),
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
  .input(z.object({ account_id: z.string(), team_id: z.string() }))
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
  .input(z.object({ account_id: z.string(), team_id: z.string() }))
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
  .input(z.object({ account_id: z.string(), team_id: z.string(), user_email: z.string() }))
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
  .input(z.object({ account_id: z.string(), invite_verification_code: z.string() }))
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
  .input(z.object({ account_id: z.string(), team_id: z.string(), user_id: z.string() }))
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
  .input(z.object({ account_id: z.string(), team_id: z.string() }))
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
  .input(z.object({ account_id: z.string(), team_id: z.string() }))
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
    z.object({
      account_id: z.string(),
      team_id: z.string(),
      project: z.string(),
      team_type: z
        .enum([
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
        ])
        .meta({ description: 'Team type (permission level)' }),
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
    z.object({
      account_id: z.string(),
      team_id: z.string(),
      project: z.string(),
      team_type: z
        .enum([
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
        ])
        .meta({ description: 'Team type (permission level)' })
        .exactOptional(),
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
  .input(z.object({ account_id: z.string(), team_id: z.string(), project: z.string() }))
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
  .input(z.object({ account_id: z.string(), team_id: z.string() }))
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
  .input(z.object({ account_id: z.string(), user_id: z.string() }))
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
  .input(z.object({ account_id: z.string(), user_id: z.string() }))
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
    z.object({
      account_id: z.string(),
      limit: z
        .int()
        .min(1)
        .max(500)
        .default(100)
        .meta({ description: 'Maximum number of results to return' })
        .exactOptional(),
      order_by: z
        .enum([
          'user_email:asc',
          'user_email:desc',
          'user_id:asc',
          'user_id:desc',
          'real_name:asc',
          'real_name:desc',
        ])
        .meta({ description: 'Sorting criteria; desc is descending order and asc ascending' })
        .exactOptional(),
      query: z
        .string()
        .max(128)
        .meta({ description: 'Very simple filtering is used; a single word is recommended' })
        .exactOptional(),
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
    z.object({
      account_id: z.string(),
      do_not_store: z
        .boolean()
        .default(false)
        .meta({ description: 'Do not store details' })
        .exactOptional(),
      flags: z.array(z.string()).meta({ description: 'Optimization flags' }),
      mysql_version: z
        .enum(['5.0', '5.1', '5.5', '5.6', '5.7', '8.0', '8.1', '8.2', '8.3', '8.4'])
        .meta({ description: 'An enumeration.' }),
      query: z.string().meta({ description: 'Query' }),
      schema_metadata: z.string().meta({ description: 'Schema metadata' }).exactOptional(),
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
    z.object({
      account_id: z.string(),
      do_not_store: z
        .boolean()
        .default(false)
        .meta({ description: 'Do not store details' })
        .exactOptional(),
      flags: z.array(z.string()).meta({ description: 'Optimization flags' }),
      pg_version: z
        .enum(['18', '17', '16', '15', '14', '13', '12', '11', '10', '9', '8', '7'])
        .meta({ description: 'An enumeration.' }),
      query: z.string().meta({ description: 'Query' }),
      schema_metadata: z.string().meta({ description: 'Schema metadata' }).exactOptional(),
    }),
  )
  .output(PGAccountQueryOptimizeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
