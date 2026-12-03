import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuthorizationCodeAuthMethodEnumSchema,
  BindingTypeEnumSchema,
  DigestAlgorithmEnumSchema,
  GroupKerberosSourceConnectionRequestSchema,
  GroupKerberosSourceConnectionSchema,
  GroupLDAPSourceConnectionRequestSchema,
  GroupLDAPSourceConnectionSchema,
  GroupMatchingModeEnumSchema,
  GroupOAuthSourceConnectionRequestSchema,
  GroupOAuthSourceConnectionSchema,
  GroupPlexSourceConnectionRequestSchema,
  GroupPlexSourceConnectionSchema,
  GroupSAMLSourceConnectionRequestSchema,
  GroupSAMLSourceConnectionSchema,
  GroupSourceConnectionSchema,
  GroupTelegramSourceConnectionRequestSchema,
  GroupTelegramSourceConnectionSchema,
  KadminTypeEnumSchema,
  KerberosSourceRequestSchema,
  KerberosSourceSchema,
  LDAPDebugSchema,
  LDAPSourceRequestSchema,
  LDAPSourceSchema,
  OAuthSourceRequestSchema,
  OAuthSourceSchema,
  PKCEMethodEnumSchema,
  PaginatedGroupKerberosSourceConnectionListSchema,
  PaginatedGroupLDAPSourceConnectionListSchema,
  PaginatedGroupOAuthSourceConnectionListSchema,
  PaginatedGroupPlexSourceConnectionListSchema,
  PaginatedGroupSAMLSourceConnectionListSchema,
  PaginatedGroupSourceConnectionListSchema,
  PaginatedGroupTelegramSourceConnectionListSchema,
  PaginatedKerberosSourceListSchema,
  PaginatedLDAPSourceListSchema,
  PaginatedOAuthSourceListSchema,
  PaginatedPlexSourceListSchema,
  PaginatedSAMLSourceListSchema,
  PaginatedSCIMSourceGroupListSchema,
  PaginatedSCIMSourceListSchema,
  PaginatedSCIMSourceUserListSchema,
  PaginatedSourceListSchema,
  PaginatedTelegramSourceListSchema,
  PaginatedUserKerberosSourceConnectionListSchema,
  PaginatedUserLDAPSourceConnectionListSchema,
  PaginatedUserOAuthSourceConnectionListSchema,
  PaginatedUserPlexSourceConnectionListSchema,
  PaginatedUserSAMLSourceConnectionListSchema,
  PaginatedUserSourceConnectionListSchema,
  PaginatedUserTelegramSourceConnectionListSchema,
  PlexSourceRequestSchema,
  PlexSourceSchema,
  PolicyEngineModeSchema,
  ProviderTypeEnumSchema,
  RedirectChallengeSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLSourceRequestSchema,
  SAMLSourceSchema,
  SCIMSourceGroupRequestSchema,
  SCIMSourceGroupSchema,
  SCIMSourceRequestSchema,
  SCIMSourceSchema,
  SCIMSourceUserRequestSchema,
  SCIMSourceUserSchema,
  ServiceBindMethodEnumSchema,
  SignatureAlgorithmEnumSchema,
  SourceSchema,
  SourceTypeSchema,
  SyncOutgoingTriggerModeEnumSchema,
  SyncStatusSchema,
  TelegramSourceRequestSchema,
  TelegramSourceSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserKerberosSourceConnectionRequestSchema,
  UserKerberosSourceConnectionSchema,
  UserLDAPSourceConnectionRequestSchema,
  UserLDAPSourceConnectionSchema,
  UserMatchingModeEnumSchema,
  UserOAuthSourceConnectionRequestSchema,
  UserOAuthSourceConnectionSchema,
  UserPlexSourceConnectionRequestSchema,
  UserPlexSourceConnectionSchema,
  UserSAMLSourceConnectionRequestSchema,
  UserSAMLSourceConnectionSchema,
  UserSettingSchema,
  UserSourceConnectionSchema,
  UserTelegramSourceConnectionRequestSchema,
  UserTelegramSourceConnectionSchema,
} from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSourcesAll: t.procedure
    .input(
      z.object({
        managed: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesAllSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllSlugUsedBy: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllTypes: t.procedure.output(z.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSourcesAllUserSettings: t.procedure.output(z.array(UserSettingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSourcesGroupConnectionsAll: t.procedure
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGroupSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsAllId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GroupSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsAllId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(GroupSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsAllId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesGroupConnectionsAllId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(GroupSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsAllIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberos: t.procedure
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGroupKerberosSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsKerberos: t.procedure
    .input(GroupKerberosSourceConnectionRequestSchema)
    .output(GroupKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberosId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GroupKerberosSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsKerberosId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(GroupKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsKerberosId: t.procedure
    .input(z.object({ id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsKerberosId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(GroupKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberosIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdap: t.procedure
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGroupLDAPSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsLdap: t.procedure
    .input(GroupLDAPSourceConnectionRequestSchema)
    .output(GroupLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdapId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GroupLDAPSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsLdapId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(GroupLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsLdapId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesGroupConnectionsLdapId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(GroupLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdapIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauth: t.procedure
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGroupOAuthSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsOauth: t.procedure
    .input(GroupOAuthSourceConnectionRequestSchema)
    .output(GroupOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauthId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GroupOAuthSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsOauthId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(GroupOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsOauthId: t.procedure
    .input(z.object({ id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsOauthId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(GroupOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauthIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlex: t.procedure
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGroupPlexSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsPlex: t.procedure
    .input(GroupPlexSourceConnectionRequestSchema)
    .output(GroupPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlexId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GroupPlexSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsPlexId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(GroupPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsPlexId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesGroupConnectionsPlexId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(GroupPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlexIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSaml: t.procedure
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGroupSAMLSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsSaml: t.procedure
    .input(GroupSAMLSourceConnectionRequestSchema)
    .output(GroupSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSamlId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GroupSAMLSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsSamlId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(GroupSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsSamlId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesGroupConnectionsSamlId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(GroupSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSamlIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegram: t.procedure
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGroupTelegramSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsTelegram: t.procedure
    .input(GroupTelegramSourceConnectionRequestSchema)
    .output(GroupTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegramId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GroupTelegramSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsTelegramId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(GroupTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsTelegramId: t.procedure
    .input(z.object({ id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsTelegramId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(GroupTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegramIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberos: t.procedure
    .input(
      z.object({
        enabled: z.boolean().exactOptional(),
        kadmin_type: KadminTypeEnumSchema.meta({
          description: 'KAdmin server type\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        password_login_update_internal_password: z.boolean().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        realm: z.string().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        spnego_server_name: z.string().exactOptional(),
        sync_principal: z.string().exactOptional(),
        sync_users: z.boolean().exactOptional(),
        sync_users_password: z.boolean().exactOptional(),
      }),
    )
    .output(PaginatedKerberosSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesKerberos: t.procedure
    .input(KerberosSourceRequestSchema)
    .output(KerberosSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(KerberosSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesKerberosSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        realm: z.string().min(1).meta({ description: 'Kerberos realm' }),
        krb5_conf: z
          .string()
          .meta({ description: 'Custom krb5.conf to use. Uses the system one by default' })
          .exactOptional(),
        kadmin_type: KadminTypeEnumSchema.meta({
          description: 'KAdmin server type',
        }).exactOptional(),
        sync_users: z
          .boolean()
          .meta({ description: 'Sync users from Kerberos into authentik' })
          .exactOptional(),
        sync_users_password: z
          .boolean()
          .meta({ description: 'When a user changes their password, sync it back to Kerberos' })
          .exactOptional(),
        sync_principal: z
          .string()
          .meta({ description: 'Principal to authenticate to kadmin for sync.' })
          .exactOptional(),
        sync_password: z
          .string()
          .meta({ description: 'Password to authenticate to kadmin for sync', writeOnly: true })
          .exactOptional(),
        sync_keytab: z
          .string()
          .meta({
            description:
              'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
            writeOnly: true,
          })
          .exactOptional(),
        sync_ccache: z
          .string()
          .meta({
            description:
              'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
            writeOnly: true,
          })
          .exactOptional(),
        spnego_server_name: z
          .string()
          .meta({
            description:
              'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
          })
          .exactOptional(),
        spnego_keytab: z
          .string()
          .meta({
            description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
            writeOnly: true,
          })
          .exactOptional(),
        spnego_ccache: z
          .string()
          .meta({
            description: 'Credential cache to use for SPNEGO in form type:residual',
            writeOnly: true,
          })
          .exactOptional(),
        password_login_update_internal_password: z
          .boolean()
          .meta({
            description:
              'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
          })
          .exactOptional(),
        sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
          description: 'When to trigger sync for outgoing providers',
        }).exactOptional(),
      }),
    )
    .output(KerberosSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesKerberosSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesKerberosSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        realm: z.string().min(1).meta({ description: 'Kerberos realm' }).exactOptional(),
        krb5_conf: z
          .string()
          .meta({ description: 'Custom krb5.conf to use. Uses the system one by default' })
          .exactOptional(),
        kadmin_type: KadminTypeEnumSchema.meta({
          description: 'KAdmin server type',
        }).exactOptional(),
        sync_users: z
          .boolean()
          .meta({ description: 'Sync users from Kerberos into authentik' })
          .exactOptional(),
        sync_users_password: z
          .boolean()
          .meta({ description: 'When a user changes their password, sync it back to Kerberos' })
          .exactOptional(),
        sync_principal: z
          .string()
          .meta({ description: 'Principal to authenticate to kadmin for sync.' })
          .exactOptional(),
        sync_password: z
          .string()
          .meta({ description: 'Password to authenticate to kadmin for sync', writeOnly: true })
          .exactOptional(),
        sync_keytab: z
          .string()
          .meta({
            description:
              'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
            writeOnly: true,
          })
          .exactOptional(),
        sync_ccache: z
          .string()
          .meta({
            description:
              'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
            writeOnly: true,
          })
          .exactOptional(),
        spnego_server_name: z
          .string()
          .meta({
            description:
              'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
          })
          .exactOptional(),
        spnego_keytab: z
          .string()
          .meta({
            description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
            writeOnly: true,
          })
          .exactOptional(),
        spnego_ccache: z
          .string()
          .meta({
            description: 'Credential cache to use for SPNEGO in form type:residual',
            writeOnly: true,
          })
          .exactOptional(),
        password_login_update_internal_password: z
          .boolean()
          .meta({
            description:
              'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
          })
          .exactOptional(),
        sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
          description: 'When to trigger sync for outgoing providers',
        }).exactOptional(),
      }),
    )
    .output(KerberosSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlugSyncStatus: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlugUsedBy: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdap: t.procedure
    .input(
      z.object({
        additional_group_dn: z.string().exactOptional(),
        additional_user_dn: z.string().exactOptional(),
        base_dn: z.string().exactOptional(),
        bind_cn: z.string().exactOptional(),
        client_certificate: z.uuid().exactOptional(),
        delete_not_found_objects: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        group_membership_field: z.string().exactOptional(),
        group_object_filter: z.string().exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        lookup_groups_from_user: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        object_uniqueness_field: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        password_login_update_internal_password: z.boolean().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        peer_certificate: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        server_uri: z.string().exactOptional(),
        service_bind_method: ServiceBindMethodEnumSchema.meta({
          description: 'Authentication method used for LDAP synchronization and writeback.\n\n',
        }).exactOptional(),
        slug: z.string().exactOptional(),
        sni: z.boolean().exactOptional(),
        start_tls: z.boolean().exactOptional(),
        sync_group_hierarchy: z.boolean().exactOptional(),
        sync_groups: z.boolean().exactOptional(),
        sync_parent_group: z.uuid().exactOptional(),
        sync_users: z.boolean().exactOptional(),
        sync_users_password: z.boolean().exactOptional(),
        user_membership_attribute: z.string().exactOptional(),
        user_object_filter: z.string().exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(PaginatedLDAPSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesLdap: t.procedure
    .input(LDAPSourceRequestSchema)
    .output(LDAPSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(LDAPSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesLdapSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        server_uri: z.url().min(1),
        peer_certificate: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
          })
          .exactOptional(),
        client_certificate: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Client certificate to authenticate against the LDAP Server's Certificate.",
          })
          .exactOptional(),
        bind_cn: z.string().exactOptional(),
        bind_password: z.string().meta({ writeOnly: true }).exactOptional(),
        service_bind_method: ServiceBindMethodEnumSchema.meta({
          description: 'Authentication method used for LDAP synchronization and writeback.',
        }).exactOptional(),
        start_tls: z.boolean().exactOptional(),
        sni: z.boolean().exactOptional(),
        base_dn: z.string().min(1),
        additional_user_dn: z
          .string()
          .meta({ description: 'Prepended to Base DN for User-queries.' })
          .exactOptional(),
        additional_group_dn: z
          .string()
          .meta({ description: 'Prepended to Base DN for Group-queries.' })
          .exactOptional(),
        user_object_filter: z
          .string()
          .min(1)
          .meta({ description: 'Consider Objects matching this filter to be Users.' })
          .exactOptional(),
        group_object_filter: z
          .string()
          .min(1)
          .meta({ description: 'Consider Objects matching this filter to be Groups.' })
          .exactOptional(),
        group_membership_field: z
          .string()
          .min(1)
          .meta({ description: 'Field which contains members of a group.' })
          .exactOptional(),
        user_membership_attribute: z
          .string()
          .min(1)
          .meta({ description: 'Attribute which matches the value of `group_membership_field`.' })
          .exactOptional(),
        object_uniqueness_field: z
          .string()
          .min(1)
          .meta({ description: 'Field which contains a unique Identifier.' })
          .exactOptional(),
        password_login_update_internal_password: z
          .boolean()
          .meta({ description: 'Update internal authentik password when login succeeds with LDAP' })
          .exactOptional(),
        sync_users: z.boolean().exactOptional(),
        sync_users_password: z
          .boolean()
          .meta({
            description:
              'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
          })
          .exactOptional(),
        sync_groups: z.boolean().exactOptional(),
        sync_parent_group: z.uuid().nullable().exactOptional(),
        lookup_groups_from_user: z
          .boolean()
          .meta({
            description:
              'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
          })
          .exactOptional(),
        delete_not_found_objects: z
          .boolean()
          .meta({
            description:
              'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
          })
          .exactOptional(),
        sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
          description: 'When to trigger sync for outgoing providers',
        }).exactOptional(),
        sync_group_hierarchy: z
          .boolean()
          .meta({ description: 'Sync group parentage/hierarchy from LDAP directories.' })
          .exactOptional(),
      }),
    )
    .output(LDAPSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesLdapSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesLdapSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        server_uri: z.url().min(1).exactOptional(),
        peer_certificate: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
          })
          .exactOptional(),
        client_certificate: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Client certificate to authenticate against the LDAP Server's Certificate.",
          })
          .exactOptional(),
        bind_cn: z.string().exactOptional(),
        bind_password: z.string().meta({ writeOnly: true }).exactOptional(),
        service_bind_method: ServiceBindMethodEnumSchema.meta({
          description: 'Authentication method used for LDAP synchronization and writeback.',
        }).exactOptional(),
        start_tls: z.boolean().exactOptional(),
        sni: z.boolean().exactOptional(),
        base_dn: z.string().min(1).exactOptional(),
        additional_user_dn: z
          .string()
          .meta({ description: 'Prepended to Base DN for User-queries.' })
          .exactOptional(),
        additional_group_dn: z
          .string()
          .meta({ description: 'Prepended to Base DN for Group-queries.' })
          .exactOptional(),
        user_object_filter: z
          .string()
          .min(1)
          .meta({ description: 'Consider Objects matching this filter to be Users.' })
          .exactOptional(),
        group_object_filter: z
          .string()
          .min(1)
          .meta({ description: 'Consider Objects matching this filter to be Groups.' })
          .exactOptional(),
        group_membership_field: z
          .string()
          .min(1)
          .meta({ description: 'Field which contains members of a group.' })
          .exactOptional(),
        user_membership_attribute: z
          .string()
          .min(1)
          .meta({ description: 'Attribute which matches the value of `group_membership_field`.' })
          .exactOptional(),
        object_uniqueness_field: z
          .string()
          .min(1)
          .meta({ description: 'Field which contains a unique Identifier.' })
          .exactOptional(),
        password_login_update_internal_password: z
          .boolean()
          .meta({ description: 'Update internal authentik password when login succeeds with LDAP' })
          .exactOptional(),
        sync_users: z.boolean().exactOptional(),
        sync_users_password: z
          .boolean()
          .meta({
            description:
              'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
          })
          .exactOptional(),
        sync_groups: z.boolean().exactOptional(),
        sync_parent_group: z.uuid().nullable().exactOptional(),
        lookup_groups_from_user: z
          .boolean()
          .meta({
            description:
              'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
          })
          .exactOptional(),
        delete_not_found_objects: z
          .boolean()
          .meta({
            description:
              'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
          })
          .exactOptional(),
        sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
          description: 'When to trigger sync for outgoing providers',
        }).exactOptional(),
        sync_group_hierarchy: z
          .boolean()
          .meta({ description: 'Sync group parentage/hierarchy from LDAP directories.' })
          .exactOptional(),
      }),
    )
    .output(LDAPSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugDebug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(LDAPDebugSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugSyncStatus: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugUsedBy: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauth: t.procedure
    .input(
      z.object({
        access_token_url: z.string().exactOptional(),
        additional_scopes: z.string().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        authorization_url: z.string().exactOptional(),
        consumer_key: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.\n\n',
        }).exactOptional(),
        has_jwks: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        profile_url: z.string().exactOptional(),
        provider_type: z.string().exactOptional(),
        request_token_url: z.string().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
      }),
    )
    .output(PaginatedOAuthSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesOauth: t.procedure
    .input(OAuthSourceRequestSchema)
    .output(OAuthSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(OAuthSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesOauthSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        provider_type: ProviderTypeEnumSchema,
        request_token_url: z
          .string()
          .nullable()
          .meta({
            description:
              'URL used to request the initial token. This URL is only required for OAuth 1.',
          })
          .exactOptional(),
        authorization_url: z
          .string()
          .nullable()
          .meta({ description: 'URL the user is redirect to to conest the flow.' })
          .exactOptional(),
        access_token_url: z
          .string()
          .nullable()
          .meta({ description: 'URL used by authentik to retrieve tokens.' })
          .exactOptional(),
        profile_url: z
          .string()
          .nullable()
          .meta({ description: 'URL used by authentik to get user information.' })
          .exactOptional(),
        pkce: PKCEMethodEnumSchema.exactOptional(),
        consumer_key: z.string().min(1),
        consumer_secret: z.string().meta({ writeOnly: true }).exactOptional(),
        additional_scopes: z.string().exactOptional(),
        oidc_well_known_url: z.string().exactOptional(),
        oidc_jwks_url: z.string().exactOptional(),
        oidc_jwks: z.record(z.string(), z.any()).exactOptional(),
        authorization_code_auth_method: AuthorizationCodeAuthMethodEnumSchema.meta({
          description:
            'How to perform authentication during an authorization_code token request flow',
        }).exactOptional(),
      }),
    )
    .output(OAuthSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesOauthSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesOauthSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        provider_type: ProviderTypeEnumSchema.exactOptional(),
        request_token_url: z
          .string()
          .nullable()
          .meta({
            description:
              'URL used to request the initial token. This URL is only required for OAuth 1.',
          })
          .exactOptional(),
        authorization_url: z
          .string()
          .nullable()
          .meta({ description: 'URL the user is redirect to to conest the flow.' })
          .exactOptional(),
        access_token_url: z
          .string()
          .nullable()
          .meta({ description: 'URL used by authentik to retrieve tokens.' })
          .exactOptional(),
        profile_url: z
          .string()
          .nullable()
          .meta({ description: 'URL used by authentik to get user information.' })
          .exactOptional(),
        pkce: PKCEMethodEnumSchema.exactOptional(),
        consumer_key: z.string().min(1).exactOptional(),
        consumer_secret: z.string().meta({ writeOnly: true }).exactOptional(),
        additional_scopes: z.string().exactOptional(),
        oidc_well_known_url: z.string().exactOptional(),
        oidc_jwks_url: z.string().exactOptional(),
        oidc_jwks: z.record(z.string(), z.any()).exactOptional(),
        authorization_code_auth_method: AuthorizationCodeAuthMethodEnumSchema.meta({
          description:
            'How to perform authentication during an authorization_code token request flow',
        }).exactOptional(),
      }),
    )
    .output(OAuthSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSlugUsedBy: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSourceTypes: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(z.array(SourceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlex: t.procedure
    .input(
      z.object({
        allow_friends: z.boolean().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        client_id: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
      }),
    )
    .output(PaginatedPlexSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlex: t.procedure
    .input(PlexSourceRequestSchema)
    .output(PlexSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlexSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(PlexSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesPlexSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        client_id: z
          .string()
          .min(1)
          .meta({ description: 'Client identifier used to talk to Plex.' })
          .exactOptional(),
        allowed_servers: z
          .array(z.string().min(1))
          .meta({
            description:
              'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          })
          .exactOptional(),
        allow_friends: z
          .boolean()
          .meta({ description: "Allow friends to authenticate, even if you don't share a server." })
          .exactOptional(),
        plex_token: z.string().min(1).meta({ description: 'Plex token used to check friends' }),
      }),
    )
    .output(PlexSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesPlexSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesPlexSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        client_id: z
          .string()
          .min(1)
          .meta({ description: 'Client identifier used to talk to Plex.' })
          .exactOptional(),
        allowed_servers: z
          .array(z.string().min(1))
          .meta({
            description:
              'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          })
          .exactOptional(),
        allow_friends: z
          .boolean()
          .meta({ description: "Allow friends to authenticate, even if you don't share a server." })
          .exactOptional(),
        plex_token: z
          .string()
          .min(1)
          .meta({ description: 'Plex token used to check friends' })
          .exactOptional(),
      }),
    )
    .output(PlexSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlexSlugUsedBy: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlexRedeemToken: t.procedure
    .input(z.object({ slug: z.string().exactOptional(), plex_token: z.string().min(1) }))
    .output(RedirectChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlexRedeemTokenAuthenticated: t.procedure
    .input(z.object({ slug: z.string().exactOptional(), plex_token: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSaml: t.procedure
    .input(
      z.object({
        allow_idp_initiated: z.boolean().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        binding_type: BindingTypeEnumSchema.exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        force_authn: z.boolean().exactOptional(),
        issuer_override: z.string().exactOptional(),
        managed: z.string().exactOptional(),
        name: z.string().exactOptional(),
        name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
          description:
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
        }).exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        pre_authentication_flow: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signed_assertion: z.boolean().exactOptional(),
        signed_response: z.boolean().exactOptional(),
        signing_kp: z.uuid().exactOptional(),
        slo_url: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        sso_url: z.string().exactOptional(),
        temporary_user_delete_after: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
        verification_kp: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedSAMLSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesSaml: t.procedure
    .input(SAMLSourceRequestSchema)
    .output(SAMLSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SAMLSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesSamlSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
        issuer_override: z
          .string()
          .meta({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' })
          .exactOptional(),
        sso_url: z
          .url()
          .min(1)
          .meta({ description: 'URL that the initial Login request is sent to.' }),
        slo_url: z
          .url()
          .nullable()
          .meta({ description: 'Optional URL if your IDP supports Single-Logout.' })
          .exactOptional(),
        allow_idp_initiated: z
          .boolean()
          .meta({
            description:
              'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
          })
          .exactOptional(),
        force_authn: z
          .boolean()
          .meta({
            description:
              'When enabled, the IdP will re-authenticate the user even if a session exists.',
          })
          .exactOptional(),
        name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
          description:
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
        }).exactOptional(),
        binding_type: BindingTypeEnumSchema.exactOptional(),
        verification_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
          })
          .exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
          })
          .exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        temporary_user_delete_after: z
          .string()
          .min(1)
          .meta({
            description:
              "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
          })
          .exactOptional(),
        encryption_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          })
          .exactOptional(),
        signed_assertion: z.boolean().exactOptional(),
        signed_response: z.boolean().exactOptional(),
      }),
    )
    .output(SAMLSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesSamlSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesSamlSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        pre_authentication_flow: z
          .uuid()
          .meta({ description: 'Flow used before authentication.' })
          .exactOptional(),
        issuer_override: z
          .string()
          .meta({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' })
          .exactOptional(),
        sso_url: z
          .url()
          .min(1)
          .meta({ description: 'URL that the initial Login request is sent to.' })
          .exactOptional(),
        slo_url: z
          .url()
          .nullable()
          .meta({ description: 'Optional URL if your IDP supports Single-Logout.' })
          .exactOptional(),
        allow_idp_initiated: z
          .boolean()
          .meta({
            description:
              'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
          })
          .exactOptional(),
        force_authn: z
          .boolean()
          .meta({
            description:
              'When enabled, the IdP will re-authenticate the user even if a session exists.',
          })
          .exactOptional(),
        name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
          description:
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
        }).exactOptional(),
        binding_type: BindingTypeEnumSchema.exactOptional(),
        verification_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
          })
          .exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
          })
          .exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        temporary_user_delete_after: z
          .string()
          .min(1)
          .meta({
            description:
              "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
          })
          .exactOptional(),
        encryption_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          })
          .exactOptional(),
        signed_assertion: z.boolean().exactOptional(),
        signed_response: z.boolean().exactOptional(),
      }),
    )
    .output(SAMLSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlugMetadata: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SAMLMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlugUsedBy: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScim: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSCIMSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesScim: t.procedure
    .input(SCIMSourceRequestSchema)
    .output(SCIMSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SCIMSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
      }),
    )
    .output(SCIMSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesScimSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
      }),
    )
    .output(SCIMSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimSlugUsedBy: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroups: t.procedure
    .input(
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSCIMSourceGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesScimGroups: t.procedure
    .input(SCIMSourceGroupRequestSchema)
    .output(SCIMSourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroupsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SCIMSourceGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        external_id: z.string().min(1),
        group: z.uuid(),
        source: z.uuid(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(SCIMSourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimGroupsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesScimGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        external_id: z.string().min(1).exactOptional(),
        group: z.uuid().exactOptional(),
        source: z.uuid().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(SCIMSourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroupsIdUsedBy: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsers: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user__id: z.int().exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSCIMSourceUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesScimUsers: t.procedure
    .input(SCIMSourceUserRequestSchema)
    .output(SCIMSourceUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SCIMSourceUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimUsersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        external_id: z.string().min(1),
        user: z.int(),
        source: z.uuid(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(SCIMSourceUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimUsersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesScimUsersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        external_id: z.string().min(1).exactOptional(),
        user: z.int().exactOptional(),
        source: z.uuid().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(SCIMSourceUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsersIdUsedBy: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegram: t.procedure
    .input(
      z.object({
        authentication_flow: z.uuid().exactOptional(),
        bot_username: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        request_message_access: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
      }),
    )
    .output(PaginatedTelegramSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesTelegram: t.procedure
    .input(TelegramSourceRequestSchema)
    .output(TelegramSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegramSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(TelegramSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesTelegramSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        bot_username: z.string().min(1).meta({ description: 'Telegram bot username' }),
        bot_token: z.string().min(1).meta({ description: 'Telegram bot token', writeOnly: true }),
        request_message_access: z
          .boolean()
          .meta({ description: 'Request access to send messages from your bot.' })
          .exactOptional(),
        pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
      }),
    )
    .output(TelegramSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesTelegramSlug: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesTelegramSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        bot_username: z
          .string()
          .min(1)
          .meta({ description: 'Telegram bot username' })
          .exactOptional(),
        bot_token: z
          .string()
          .min(1)
          .meta({ description: 'Telegram bot token', writeOnly: true })
          .exactOptional(),
        request_message_access: z
          .boolean()
          .meta({ description: 'Request access to send messages from your bot.' })
          .exactOptional(),
        pre_authentication_flow: z
          .uuid()
          .meta({ description: 'Flow used before authentication.' })
          .exactOptional(),
      }),
    )
    .output(TelegramSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesTelegramSlugConnectUser: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        id: z.int(),
        first_name: z.string().min(1).max(255).exactOptional(),
        last_name: z.string().min(1).max(255).exactOptional(),
        username: z.string().min(1).max(255).exactOptional(),
        photo_url: z.url().min(1).exactOptional(),
        auth_date: z.int(),
        hash: z.string().min(1).max(64),
      }),
    )
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegramSlugUsedBy: t.procedure
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAll: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedUserSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAllId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsAllId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(UserSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsAllId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesUserConnectionsAllId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(UserSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAllIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberos: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedUserKerberosSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsKerberos: t.procedure
    .input(UserKerberosSourceConnectionRequestSchema)
    .output(UserKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberosId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserKerberosSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsKerberosId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(UserKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsKerberosId: t.procedure
    .input(z.object({ id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsKerberosId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(UserKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberosIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdap: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedUserLDAPSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsLdap: t.procedure
    .input(UserLDAPSourceConnectionRequestSchema)
    .output(UserLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdapId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserLDAPSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsLdapId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(UserLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsLdapId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesUserConnectionsLdapId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(UserLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdapIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauth: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedUserOAuthSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsOauth: t.procedure
    .input(UserOAuthSourceConnectionRequestSchema)
    .output(UserOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauthId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserOAuthSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsOauthId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid(),
        identifier: z.string().min(1),
        access_token: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(UserOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsOauthId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesUserConnectionsOauthId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
        access_token: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(UserOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauthIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlex: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedUserPlexSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsPlex: t.procedure
    .input(UserPlexSourceConnectionRequestSchema)
    .output(UserPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlexId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserPlexSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsPlexId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid(),
        identifier: z.string().min(1),
        plex_token: z.string().min(1).meta({ writeOnly: true }),
      }),
    )
    .output(UserPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsPlexId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesUserConnectionsPlexId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
        plex_token: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .output(UserPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlexIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSaml: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedUserSAMLSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsSaml: t.procedure
    .input(UserSAMLSourceConnectionRequestSchema)
    .output(UserSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSamlId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserSAMLSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsSamlId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(UserSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsSamlId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesUserConnectionsSamlId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(UserSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSamlIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegram: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedUserTelegramSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsTelegram: t.procedure
    .input(UserTelegramSourceConnectionRequestSchema)
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegramId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserTelegramSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsTelegramId: t.procedure
    .input(z.object({ id: z.int(), source: z.uuid(), identifier: z.string().min(1) }))
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsTelegramId: t.procedure
    .input(z.object({ id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsTelegramId: t.procedure
    .input(
      z.object({
        id: z.int(),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegramIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
