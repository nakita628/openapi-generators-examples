import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ account_id: v.string() }))
    .output(AccountPaymentMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdPaymentMethods: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AccountAttachPaymentMethodResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdAuthentication: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AccountAuthenticationMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdAuthentication: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        auth_token_extend_when_used: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Extend authentication token validity when used'),
        ),
        auth_token_max_age_seconds: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(1296000)), 36000),
          v.description('Auth Token Max Age Seconds'),
        ),
        authentication_method_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Authentication Method Name'),
        ),
        authentication_method_type: v.pipe(
          v.picklist(['internal', 'saml']),
          v.description('An enumeration.'),
        ),
        auto_join_team_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description(
              'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
            ),
          ),
        ),
        auto_join_user_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              'Automatically add users to a group, when user signs up using this authentication method',
            ),
          ),
        ),
        linked_domains: v.optional(
          v.pipe(
            v.array(
              v.object({
                domain_id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(36)),
                  v.description('Domain ID'),
                ),
              }),
            ),
            v.description('Linked Domains'),
          ),
        ),
        saml_assertion_signed_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable WantAssertionsSigned")),
        ),
        saml_authn_requests_signed_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable AuthnRequestsSigned")),
        ),
        saml_certificate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(16384)),
            v.description("Identity provider's certificate"),
          ),
        ),
        saml_digest_algorithm: v.pipe(
          v.optional(v.picklist(['sha1', 'sha256', 'sha384', 'sha512']), 'sha256'),
          v.description('An enumeration.'),
        ),
        saml_entity_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Saml Entity ID')),
        ),
        saml_field_mapping: v.optional(
          v.pipe(
            v.object({
              email: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'email'),
                v.description('Field name for user email'),
              ),
              first_name: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'first_name'),
                v.description("Field name for user's first name"),
              ),
              groups: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'groups'),
                v.description(
                  "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
                ),
              ),
              identity: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'email'),
                v.description(
                  "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
                ),
              ),
              last_name: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'last_name'),
                v.description("Field name for user's lastname"),
              ),
              real_name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description(
                    "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
                  ),
                ),
              ),
            }),
            v.description('SAMLFieldMapping'),
          ),
        ),
        saml_idp_login_allowed: v.pipe(
          v.optional(v.boolean(), false),
          v.description("Set to 'true' to enable IdP initiated login"),
        ),
        saml_idp_url: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Saml Idp Url')),
        ),
        saml_join_groups: v.pipe(
          v.optional(v.boolean(), false),
          v.description('SAML join groups enabled'),
        ),
        saml_requested_authn_context_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'false' to disable RequestedAuthnContext")),
        ),
        saml_signature_algorithm: v.pipe(
          v.optional(
            v.picklist(['rsa-sha1', 'dsa-sha1', 'rsa-sha256', 'rsa-sha384', 'rsa-sha512']),
            'rsa-sha256',
          ),
          v.description('An enumeration.'),
        ),
        saml_variant: v.optional(v.pipe(v.literal('adfs'), v.description('An enumeration.'))),
        scim_enabled: v.pipe(v.optional(v.boolean(), false), v.description('SCIM enabled')),
      }),
    )
    .output(AccountAuthenticationMethodCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(v.object({ account_id: v.string(), account_authentication_method_id: v.string() }))
    .output(AccountAuthenticationMethodGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        account_authentication_method_id: v.string(),
        auth_token_extend_when_used: v.optional(
          v.pipe(v.boolean(), v.description('Extend authentication token validity when used')),
        ),
        auth_token_max_age_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(1296000)),
            v.description('Auth Token Max Age Seconds'),
          ),
        ),
        authentication_method_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, authentication method can be used to access account/projects in account. If false, authentication method can still be used to sign in',
            ),
          ),
        ),
        authentication_method_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Authentication Method Name'),
          ),
        ),
        auto_join_team_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description(
              'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
            ),
          ),
        ),
        auto_join_user_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              'Automatically add users to a group, when user signs up using this authentication method',
            ),
          ),
        ),
        saml_assertion_signed_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable WantAssertionsSigned")),
        ),
        saml_authn_requests_signed_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable AuthnRequestsSigned")),
        ),
        saml_certificate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(16384)),
            v.description("Identity provider's certificate"),
          ),
        ),
        saml_digest_algorithm: v.pipe(
          v.optional(v.picklist(['sha1', 'sha256', 'sha384', 'sha512']), 'sha256'),
          v.description('An enumeration.'),
        ),
        saml_entity_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Saml Entity ID')),
        ),
        saml_field_mapping: v.optional(
          v.pipe(
            v.object({
              email: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'email'),
                v.description('Field name for user email'),
              ),
              first_name: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'first_name'),
                v.description("Field name for user's first name"),
              ),
              groups: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'groups'),
                v.description(
                  "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
                ),
              ),
              identity: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'email'),
                v.description(
                  "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
                ),
              ),
              last_name: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'last_name'),
                v.description("Field name for user's lastname"),
              ),
              real_name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description(
                    "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
                  ),
                ),
              ),
            }),
            v.description('SAMLFieldMapping'),
          ),
        ),
        saml_idp_login_allowed: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable IdP initiated login")),
        ),
        saml_idp_url: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Saml Idp Url')),
        ),
        saml_join_groups: v.optional(
          v.pipe(v.boolean(), v.description('SAML join groups enabled')),
        ),
        saml_requested_authn_context_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'false' to disable RequestedAuthnContext")),
        ),
        saml_signature_algorithm: v.pipe(
          v.optional(
            v.picklist(['rsa-sha1', 'dsa-sha1', 'rsa-sha256', 'rsa-sha384', 'rsa-sha512']),
            'rsa-sha256',
          ),
          v.description('An enumeration.'),
        ),
        saml_variant: v.optional(v.pipe(v.literal('adfs'), v.description('An enumeration.'))),
        scim_enabled: v.optional(v.pipe(v.boolean(), v.description('SCIM enabled'))),
      }),
    )
    .output(AccountAuthenticationMethodUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(v.object({ account_id: v.string(), account_authentication_method_id: v.string() }))
    .output(AccountAuthenticationMethodDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdBillingGroup: t.procedure
    .input(v.object({ account_id: v.string() }))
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
    .input(v.object({ account_id: v.string() }))
    .output(AccountGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountId: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        account_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(83)), v.description('Account name')),
        ),
        primary_billing_group_id: v.optional(
          v.pipe(v.pipe(v.string(), v.codePoints(36)), v.description('Billing group ID')),
        ),
      }),
    )
    .output(AccountUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountId: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AccountDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdEvents: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AccountEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdParentAccount: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        parent_account_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description('Account ID'),
        ),
      }),
    )
    .output(AccountMoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdPaymentMethodCardId: t.procedure
    .input(v.object({ account_id: v.string(), card_id: v.string() }))
    .output(AccountPaymentMethodDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdProjects: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AccountProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdProjectProjectNameTeams: t.procedure
    .input(v.object({ account_id: v.string(), project_name: v.string() }))
    .output(AccountProjectsTeamsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeams: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AccountTeamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeams: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AccountTeamCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamId: t.procedure
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdTeamTeamId: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        team_id: v.string(),
        team_name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Team name')),
      }),
    )
    .output(AccountTeamUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamId: t.procedure
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdInvites: t.procedure
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamInvitesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdInvitesUserEmail: t.procedure
    .input(v.object({ account_id: v.string(), team_id: v.string(), user_email: v.string() }))
    .output(AccountTeamMemberCancelInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdInviteInviteVerificationCode: t.procedure
    .input(v.object({ account_id: v.string(), invite_verification_code: v.string() }))
    .output(AccountTeamMemberVerifyInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdMemberUserId: t.procedure
    .input(v.object({ account_id: v.string(), team_id: v.string(), user_id: v.string() }))
    .output(AccountTeamMembersDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdMembers: t.procedure
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamMembersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeamTeamIdMembers: t.procedure
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamMembersInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        team_id: v.string(),
        project: v.string(),
        team_type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Team type (permission level)'),
          ),
        ),
      }),
    )
    .output(AccountTeamProjectAssociationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        team_id: v.string(),
        project: v.string(),
        team_type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Team type (permission level)'),
        ),
      }),
    )
    .output(AccountTeamProjectAssociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(v.object({ account_id: v.string(), team_id: v.string(), project: v.string() }))
    .output(AccountTeamProjectDisassociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdProjects: t.procedure
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamProjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdUserUserIdProjects: t.procedure
    .input(v.object({ account_id: v.string(), user_id: v.string() }))
    .output(AccountUserProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdUserUserIdTeams: t.procedure
    .input(v.object({ account_id: v.string(), user_id: v.string() }))
    .output(AccountUserTeamsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdUsersSearch: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
          v.description('Maximum number of results to return'),
        ),
        order_by: v.optional(
          v.pipe(
            v.picklist([
              'user_email:asc',
              'user_email:desc',
              'user_id:asc',
              'user_id:desc',
              'real_name:asc',
              'real_name:desc',
            ]),
            v.description('Sorting criteria; desc is descending order and asc ascending'),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Very simple filtering is used; a single word is recommended'),
          ),
        ),
      }),
    )
    .output(AccountUsersSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdMysqlQueryOptimize: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        do_not_store: v.pipe(v.optional(v.boolean(), false), v.description('Do not store details')),
        flags: v.pipe(v.array(v.string()), v.description('Optimization flags')),
        mysql_version: v.pipe(
          v.picklist(['5.0', '5.1', '5.5', '5.6', '5.7', '8.0', '8.1', '8.2', '8.3', '8.4']),
          v.description('An enumeration.'),
        ),
        query: v.pipe(v.string(), v.description('Query')),
        schema_metadata: v.optional(v.pipe(v.string(), v.description('Schema metadata'))),
      }),
    )
    .output(MySQLAccountQueryOptimizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdPgQueryOptimize: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        do_not_store: v.pipe(v.optional(v.boolean(), false), v.description('Do not store details')),
        flags: v.pipe(v.array(v.string()), v.description('Optimization flags')),
        pg_version: v.pipe(
          v.picklist(['18', '17', '16', '15', '14', '13', '12', '11', '10', '9', '8', '7']),
          v.description('An enumeration.'),
        ),
        query: v.pipe(v.string(), v.description('Query')),
        schema_metadata: v.optional(v.pipe(v.string(), v.description('Schema metadata'))),
      }),
    )
    .output(PGAccountQueryOptimizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
