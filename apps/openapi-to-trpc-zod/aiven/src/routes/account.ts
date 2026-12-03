import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountAccountIdPaymentMethods: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountPaymentMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdPaymentMethods: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountAttachPaymentMethodResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdAuthentication: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountAuthenticationMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdAuthentication: t.procedure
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
        saml_entity_id: z
          .string()
          .max(2048)
          .meta({ description: 'Saml Entity ID' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(z.object({ account_id: z.string(), account_authentication_method_id: z.string() }))
    .output(AccountAuthenticationMethodGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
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
        saml_entity_id: z
          .string()
          .max(2048)
          .meta({ description: 'Saml Entity ID' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(z.object({ account_id: z.string(), account_authentication_method_id: z.string() }))
    .output(AccountAuthenticationMethodDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdBillingGroup: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountBillingGroupListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccount: t.procedure.output(AccountListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccount: t.procedure
    .input(AccountCreateRequestBodySchema)
    .output(AccountCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountId: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountId: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdEvents: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdParentAccount: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        parent_account_id: z.string().max(36).meta({ description: 'Account ID' }),
      }),
    )
    .output(AccountMoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdPaymentMethodCardId: t.procedure
    .input(z.object({ account_id: z.string(), card_id: z.string() }))
    .output(AccountPaymentMethodDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdProjects: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdProjectProjectNameTeams: t.procedure
    .input(z.object({ account_id: z.string(), project_name: z.string() }))
    .output(AccountProjectsTeamsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeams: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountTeamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeams: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountTeamCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamId: t.procedure
    .input(z.object({ account_id: z.string(), team_id: z.string() }))
    .output(AccountTeamGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdTeamTeamId: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        team_id: z.string(),
        team_name: z.string().max(128).meta({ description: 'Team name' }),
      }),
    )
    .output(AccountTeamUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamId: t.procedure
    .input(z.object({ account_id: z.string(), team_id: z.string() }))
    .output(AccountTeamDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdInvites: t.procedure
    .input(z.object({ account_id: z.string(), team_id: z.string() }))
    .output(AccountTeamInvitesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdInvitesUserEmail: t.procedure
    .input(z.object({ account_id: z.string(), team_id: z.string(), user_email: z.string() }))
    .output(AccountTeamMemberCancelInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdInviteInviteVerificationCode: t.procedure
    .input(z.object({ account_id: z.string(), invite_verification_code: z.string() }))
    .output(AccountTeamMemberVerifyInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdMemberUserId: t.procedure
    .input(z.object({ account_id: z.string(), team_id: z.string(), user_id: z.string() }))
    .output(AccountTeamMembersDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdMembers: t.procedure
    .input(z.object({ account_id: z.string(), team_id: z.string() }))
    .output(AccountTeamMembersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeamTeamIdMembers: t.procedure
    .input(z.object({ account_id: z.string(), team_id: z.string() }))
    .output(AccountTeamMembersInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdTeamTeamIdProjectProject: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeamTeamIdProjectProject: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(z.object({ account_id: z.string(), team_id: z.string(), project: z.string() }))
    .output(AccountTeamProjectDisassociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdProjects: t.procedure
    .input(z.object({ account_id: z.string(), team_id: z.string() }))
    .output(AccountTeamProjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdUserUserIdProjects: t.procedure
    .input(z.object({ account_id: z.string(), user_id: z.string() }))
    .output(AccountUserProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdUserUserIdTeams: t.procedure
    .input(z.object({ account_id: z.string(), user_id: z.string() }))
    .output(AccountUserTeamsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdUsersSearch: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdMysqlQueryOptimize: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdPgQueryOptimize: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
