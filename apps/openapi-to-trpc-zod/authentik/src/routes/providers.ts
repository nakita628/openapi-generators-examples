import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClientTypeEnumSchema,
  CompatibilityModeEnumSchema,
  DigestAlgorithmEnumSchema,
  EncryptionAlgorithmEnumSchema,
  ForceBindingEnumSchema,
  GoogleWorkspaceProviderGroupRequestSchema,
  GoogleWorkspaceProviderGroupSchema,
  GoogleWorkspaceProviderRequestSchema,
  GoogleWorkspaceProviderSchema,
  GoogleWorkspaceProviderUserRequestSchema,
  GoogleWorkspaceProviderUserSchema,
  GrantTypeEnumSchema,
  IssuerModeEnumSchema,
  LDAPAPIAccessModeSchema,
  LDAPProviderRequestSchema,
  LDAPProviderSchema,
  MicrosoftEntraProviderGroupRequestSchema,
  MicrosoftEntraProviderGroupSchema,
  MicrosoftEntraProviderRequestSchema,
  MicrosoftEntraProviderSchema,
  MicrosoftEntraProviderUserRequestSchema,
  MicrosoftEntraProviderUserSchema,
  OAuth2DynamicClientRegistrationRequestSchema,
  OAuth2DynamicClientRegistrationSchema,
  OAuth2ProviderLogoutMethodEnumSchema,
  OAuth2ProviderRequestSchema,
  OAuth2ProviderSchema,
  OAuth2ProviderSetupURLsSchema,
  OutgoingSyncDeleteActionSchema,
  PaginatedGoogleWorkspaceProviderGroupListSchema,
  PaginatedGoogleWorkspaceProviderListSchema,
  PaginatedGoogleWorkspaceProviderUserListSchema,
  PaginatedLDAPProviderListSchema,
  PaginatedMicrosoftEntraProviderGroupListSchema,
  PaginatedMicrosoftEntraProviderListSchema,
  PaginatedMicrosoftEntraProviderUserListSchema,
  PaginatedOAuth2DynamicClientRegistrationListSchema,
  PaginatedOAuth2ProviderListSchema,
  PaginatedProviderListSchema,
  PaginatedProxyProviderListSchema,
  PaginatedRACProviderListSchema,
  PaginatedRadiusProviderListSchema,
  PaginatedSAMLProviderListSchema,
  PaginatedSCIMProviderGroupListSchema,
  PaginatedSCIMProviderListSchema,
  PaginatedSCIMProviderUserListSchema,
  PaginatedSSFProviderListSchema,
  PaginatedWSFederationProviderListSchema,
  PolicyEngineModeSchema,
  PropertyMappingPreviewSchema,
  ProviderSchema,
  ProxyModeSchema,
  ProxyProviderRequestSchema,
  ProxyProviderSchema,
  RACProviderAuthModeEnumSchema,
  RACProviderRequestSchema,
  RACProviderSchema,
  RadiusProviderRequestSchema,
  RadiusProviderSchema,
  RedirectURIRequestSchema,
  SAMLBindingsEnumSchema,
  SAMLLogoutMethodsSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLProviderRequestSchema,
  SAMLProviderSchema,
  SCIMAuthenticationModeEnumSchema,
  SCIMProviderGroupRequestSchema,
  SCIMProviderGroupSchema,
  SCIMProviderRequestSchema,
  SCIMProviderSchema,
  SCIMProviderUserRequestSchema,
  SCIMProviderUserSchema,
  SSFProviderRequestSchema,
  SSFProviderSchema,
  SignatureAlgorithmEnumSchema,
  SubModeEnumSchema,
  SyncObjectModelEnumSchema,
  SyncObjectResultSchema,
  SyncStatusSchema,
  TypeCreateSchema,
  UsedBySchema,
  WSFedSAMLVersionEnumSchema,
  WSFederationProviderRequestSchema,
  WSFederationProviderSchema,
} from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProvidersAll: t.procedure
    .input(
      z.object({
        application__isnull: z.boolean().exactOptional(),
        backchannel: z.boolean().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersAllId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersAllIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllTypes: t.procedure.output(z.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersGoogleWorkspace: t.procedure
    .input(
      z.object({
        delegated_subject: z.string().exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z.array(z.uuid()).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspace: t.procedure
    .input(GoogleWorkspaceProviderRequestSchema)
    .output(GoogleWorkspaceProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GoogleWorkspaceProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersGoogleWorkspaceId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        delegated_subject: z.email().min(1).max(254),
        credentials: z.record(z.string(), z.any()),
        scopes: z.string().min(1).exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        default_group_email_domain: z.string().min(1),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleWorkspaceProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersGoogleWorkspaceId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        delegated_subject: z.email().min(1).max(254).exactOptional(),
        credentials: z.record(z.string(), z.any()).exactOptional(),
        scopes: z.string().min(1).exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        default_group_email_domain: z.string().min(1).exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleWorkspaceProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceIdSyncObject: t.procedure
    .input(
      z.object({
        id: z.int(),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: z.string().min(1),
        override_dry_run: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SyncObjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceIdSyncStatus: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroups: t.procedure
    .input(
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider__id: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceGroups: t.procedure
    .input(GoogleWorkspaceProviderGroupRequestSchema)
    .output(GoogleWorkspaceProviderGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroupsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GoogleWorkspaceProviderGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceGroupsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroupsIdUsedBy: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsers: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider__id: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user__id: z.int().exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceUsers: t.procedure
    .input(GoogleWorkspaceProviderUserRequestSchema)
    .output(GoogleWorkspaceProviderUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GoogleWorkspaceProviderUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceUsersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsersIdUsedBy: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdap: t.procedure
    .input(
      z.object({
        application__isnull: z.boolean().exactOptional(),
        authorization_flow__slug__iexact: z.string().exactOptional(),
        base_dn__iexact: z.string().exactOptional(),
        certificate__kp_uuid__iexact: z.uuid().exactOptional(),
        certificate__name__iexact: z.string().exactOptional(),
        gid_start_number__iexact: z.int().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        tls_server_name__iexact: z.string().exactOptional(),
        uid_start_number__iexact: z.int().exactOptional(),
      }),
    )
    .output(PaginatedLDAPProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersLdap: t.procedure
    .input(LDAPProviderRequestSchema)
    .output(LDAPProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdapId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(LDAPProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersLdapId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        base_dn: z
          .string()
          .min(1)
          .meta({ description: 'DN under which objects are accessible.' })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
        tls_server_name: z.string().exactOptional(),
        uid_start_number: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
          })
          .exactOptional(),
        gid_start_number: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
          })
          .exactOptional(),
        search_mode: LDAPAPIAccessModeSchema.exactOptional(),
        bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
        mfa_support: z
          .boolean()
          .meta({
            description:
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          })
          .exactOptional(),
      }),
    )
    .output(LDAPProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersLdapId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersLdapId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        base_dn: z
          .string()
          .min(1)
          .meta({ description: 'DN under which objects are accessible.' })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
        tls_server_name: z.string().exactOptional(),
        uid_start_number: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
          })
          .exactOptional(),
        gid_start_number: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
          })
          .exactOptional(),
        search_mode: LDAPAPIAccessModeSchema.exactOptional(),
        bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
        mfa_support: z
          .boolean()
          .meta({
            description:
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          })
          .exactOptional(),
      }),
    )
    .output(LDAPProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdapIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntra: t.procedure
    .input(
      z.object({
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z.array(z.uuid()).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMicrosoftEntraProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntra: t.procedure
    .input(MicrosoftEntraProviderRequestSchema)
    .output(MicrosoftEntraProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(MicrosoftEntraProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersMicrosoftEntraId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        client_id: z.string().min(1),
        client_secret: z.string().min(1).meta({ writeOnly: true }),
        tenant_id: z.string().min(1),
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
      }),
    )
    .output(MicrosoftEntraProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersMicrosoftEntraId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        client_id: z.string().min(1).exactOptional(),
        client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        tenant_id: z.string().min(1).exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
      }),
    )
    .output(MicrosoftEntraProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraIdSyncObject: t.procedure
    .input(
      z.object({
        id: z.int(),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: z.string().min(1),
        override_dry_run: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SyncObjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraIdSyncStatus: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroups: t.procedure
    .input(
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider__id: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMicrosoftEntraProviderGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraGroups: t.procedure
    .input(MicrosoftEntraProviderGroupRequestSchema)
    .output(MicrosoftEntraProviderGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroupsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(MicrosoftEntraProviderGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraGroupsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroupsIdUsedBy: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsers: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider__id: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user__id: z.int().exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMicrosoftEntraProviderUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraUsers: t.procedure
    .input(MicrosoftEntraProviderUserRequestSchema)
    .output(MicrosoftEntraProviderUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(MicrosoftEntraProviderUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraUsersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsersIdUsedBy: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2: t.procedure
    .input(
      z.object({
        access_code_validity: z.string().exactOptional(),
        access_token_validity: z.string().exactOptional(),
        application: z.uuid().exactOptional(),
        authorization_flow: z.uuid().exactOptional(),
        client_id: z.string().exactOptional(),
        client_type: ClientTypeEnumSchema.meta({
          description:
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
        }).exactOptional(),
        include_claims_in_id_token: z.boolean().exactOptional(),
        issuer_mode: IssuerModeEnumSchema.meta({
          description: 'Configure how the issuer field of the ID Token should be filled.\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        refresh_token_validity: z.string().exactOptional(),
        search: z.string().exactOptional(),
        signing_key: z.uuid().exactOptional(),
        sub_mode: SubModeEnumSchema.meta({
          description:
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
        }).exactOptional(),
      }),
    )
    .output(PaginatedOAuth2ProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersOauth2: t.procedure
    .input(OAuth2ProviderRequestSchema)
    .output(OAuth2ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2Dcr: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedOAuth2DynamicClientRegistrationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersOauth2Dcr: t.procedure
    .input(OAuth2DynamicClientRegistrationRequestSchema)
    .output(OAuth2DynamicClientRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2DcrPbmUuid: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(OAuth2DynamicClientRegistrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        provider: z.int(),
        default_application_group: z
          .string()
          .meta({ description: 'Group to assign to automatically created applications.' })
          .exactOptional(),
        override_authorization_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Authorization flow applied to dynamically registered clients.' })
          .exactOptional(),
        override_invalidation_flow: z.uuid().nullable().exactOptional(),
        override_property_mappings: z
          .array(z.uuid())
          .meta({ description: 'Scope mappings applied to dynamically registered clients.' })
          .exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        allowed_grant_types: z
          .array(GrantTypeEnumSchema)
          .meta({ description: 'If empty, all grant types are allowed.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      }),
    )
    .output(OAuth2DynamicClientRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersOauth2DcrPbmUuid: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        provider: z.int().exactOptional(),
        default_application_group: z
          .string()
          .meta({ description: 'Group to assign to automatically created applications.' })
          .exactOptional(),
        override_authorization_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Authorization flow applied to dynamically registered clients.' })
          .exactOptional(),
        override_invalidation_flow: z.uuid().nullable().exactOptional(),
        override_property_mappings: z
          .array(z.uuid())
          .meta({ description: 'Scope mappings applied to dynamically registered clients.' })
          .exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        allowed_grant_types: z
          .array(GrantTypeEnumSchema)
          .meta({ description: 'If empty, all grant types are allowed.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      }),
    )
    .output(OAuth2DynamicClientRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2Id: t.procedure
    .input(z.object({ id: z.int() }))
    .output(OAuth2ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersOauth2Id: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        client_type: ClientTypeEnumSchema.meta({
          description:
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
        }).exactOptional(),
        grant_types: z.array(GrantTypeEnumSchema).exactOptional(),
        client_id: z.string().min(1).max(255).exactOptional(),
        client_secret: z.string().max(255).exactOptional(),
        access_code_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_threshold: z
          .string()
          .min(1)
          .meta({
            description:
              'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        include_claims_in_id_token: z
          .boolean()
          .meta({
            description:
              "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
          })
          .exactOptional(),
        signing_key: z
          .uuid()
          .nullable()
          .meta({ description: 'Key used to sign the tokens.' })
          .exactOptional(),
        encryption_key: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
          })
          .exactOptional(),
        redirect_uris: z.array(RedirectURIRequestSchema),
        logout_uri: z.url().exactOptional(),
        logout_method: OAuth2ProviderLogoutMethodEnumSchema.meta({
          description:
            'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
        }).exactOptional(),
        sub_mode: SubModeEnumSchema.meta({
          description:
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
        }).exactOptional(),
        issuer_mode: IssuerModeEnumSchema.meta({
          description: 'Configure how the issuer field of the ID Token should be filled.',
        }).exactOptional(),
        jwt_federation_sources: z.array(z.uuid()).exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
      }),
    )
    .output(OAuth2ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersOauth2Id: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersOauth2Id: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        client_type: ClientTypeEnumSchema.meta({
          description:
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
        }).exactOptional(),
        grant_types: z.array(GrantTypeEnumSchema).exactOptional(),
        client_id: z.string().min(1).max(255).exactOptional(),
        client_secret: z.string().max(255).exactOptional(),
        access_code_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_threshold: z
          .string()
          .min(1)
          .meta({
            description:
              'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        include_claims_in_id_token: z
          .boolean()
          .meta({
            description:
              "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
          })
          .exactOptional(),
        signing_key: z
          .uuid()
          .nullable()
          .meta({ description: 'Key used to sign the tokens.' })
          .exactOptional(),
        encryption_key: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
          })
          .exactOptional(),
        redirect_uris: z.array(RedirectURIRequestSchema).exactOptional(),
        logout_uri: z.url().exactOptional(),
        logout_method: OAuth2ProviderLogoutMethodEnumSchema.meta({
          description:
            'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
        }).exactOptional(),
        sub_mode: SubModeEnumSchema.meta({
          description:
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
        }).exactOptional(),
        issuer_mode: IssuerModeEnumSchema.meta({
          description: 'Configure how the issuer field of the ID Token should be filled.',
        }).exactOptional(),
        jwt_federation_sources: z.array(z.uuid()).exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
      }),
    )
    .output(OAuth2ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdPreviewUser: t.procedure
    .input(z.object({ for_user: z.int().exactOptional(), id: z.int() }))
    .output(PropertyMappingPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdSetupUrls: t.procedure
    .input(z.object({ id: z.int() }))
    .output(OAuth2ProviderSetupURLsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxy: t.procedure
    .input(
      z.object({
        application__isnull: z.boolean().exactOptional(),
        authorization_flow__slug__iexact: z.string().exactOptional(),
        basic_auth_enabled__iexact: z.boolean().exactOptional(),
        basic_auth_password_attribute__iexact: z.string().exactOptional(),
        basic_auth_user_attribute__iexact: z.string().exactOptional(),
        certificate__kp_uuid__iexact: z.uuid().exactOptional(),
        certificate__name__iexact: z.string().exactOptional(),
        cookie_domain__iexact: z.string().exactOptional(),
        external_host__iexact: z.string().exactOptional(),
        internal_host__iexact: z.string().exactOptional(),
        internal_host_ssl_validation__iexact: z.boolean().exactOptional(),
        mode__iexact: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        property_mappings__iexact: z.array(z.uuid()).exactOptional(),
        search: z.string().exactOptional(),
        skip_path_regex__iexact: z.string().exactOptional(),
      }),
    )
    .output(PaginatedProxyProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersProxy: t.procedure
    .input(ProxyProviderRequestSchema)
    .output(ProxyProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxyId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ProxyProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersProxyId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        internal_host: z.url().exactOptional(),
        external_host: z.url().min(1),
        internal_host_ssl_validation: z
          .boolean()
          .meta({ description: 'Validate SSL Certificates of upstream servers' })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
        skip_path_regex: z
          .string()
          .meta({
            description:
              'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
          })
          .exactOptional(),
        basic_auth_enabled: z
          .boolean()
          .meta({
            description:
              'Set a custom HTTP-Basic Authentication header based on values from authentik.',
          })
          .exactOptional(),
        basic_auth_password_attribute: z
          .string()
          .meta({
            description:
              'User/Group Attribute used for the password part of the HTTP-Basic Header.',
          })
          .exactOptional(),
        basic_auth_user_attribute: z
          .string()
          .meta({
            description:
              "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
          })
          .exactOptional(),
        mode: ProxyModeSchema.meta({
          description:
            'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
        }).exactOptional(),
        intercept_header_auth: z
          .boolean()
          .meta({
            description:
              'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
          })
          .exactOptional(),
        cookie_domain: z.string().exactOptional(),
        jwt_federation_sources: z.array(z.uuid()).exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
      }),
    )
    .output(ProxyProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersProxyId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersProxyId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        internal_host: z.url().exactOptional(),
        external_host: z.url().min(1).exactOptional(),
        internal_host_ssl_validation: z
          .boolean()
          .meta({ description: 'Validate SSL Certificates of upstream servers' })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
        skip_path_regex: z
          .string()
          .meta({
            description:
              'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
          })
          .exactOptional(),
        basic_auth_enabled: z
          .boolean()
          .meta({
            description:
              'Set a custom HTTP-Basic Authentication header based on values from authentik.',
          })
          .exactOptional(),
        basic_auth_password_attribute: z
          .string()
          .meta({
            description:
              'User/Group Attribute used for the password part of the HTTP-Basic Header.',
          })
          .exactOptional(),
        basic_auth_user_attribute: z
          .string()
          .meta({
            description:
              "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
          })
          .exactOptional(),
        mode: ProxyModeSchema.meta({
          description:
            'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
        }).exactOptional(),
        intercept_header_auth: z
          .boolean()
          .meta({
            description:
              'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
          })
          .exactOptional(),
        cookie_domain: z.string().exactOptional(),
        jwt_federation_sources: z.array(z.uuid()).exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
      }),
    )
    .output(ProxyProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxyIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRac: t.procedure
    .input(
      z.object({
        application__isnull: z.boolean().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRACProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersRac: t.procedure
    .input(RACProviderRequestSchema)
    .output(RACProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRacId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RACProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersRacId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        settings: z.record(z.string(), z.any()).exactOptional(),
        access_group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
          })
          .exactOptional(),
        maximum_connections: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
          })
          .exactOptional(),
        auth_mode: RACProviderAuthModeEnumSchema.exactOptional(),
        connection_expiry: z
          .string()
          .min(1)
          .meta({
            description:
              'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        delete_token_on_disconnect: z
          .boolean()
          .meta({
            description: 'When set to true, connection tokens will be deleted upon disconnect.',
          })
          .exactOptional(),
      }),
    )
    .output(RACProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersRacId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersRacId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        settings: z.record(z.string(), z.any()).exactOptional(),
        access_group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
          })
          .exactOptional(),
        maximum_connections: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
          })
          .exactOptional(),
        auth_mode: RACProviderAuthModeEnumSchema.exactOptional(),
        connection_expiry: z
          .string()
          .min(1)
          .meta({
            description:
              'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        delete_token_on_disconnect: z
          .boolean()
          .meta({
            description: 'When set to true, connection tokens will be deleted upon disconnect.',
          })
          .exactOptional(),
      }),
    )
    .output(RACProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRacIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadius: t.procedure
    .input(
      z.object({
        application__isnull: z.boolean().exactOptional(),
        authorization_flow__slug__iexact: z.string().exactOptional(),
        client_networks__iexact: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRadiusProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersRadius: t.procedure
    .input(RadiusProviderRequestSchema)
    .output(RadiusProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadiusId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RadiusProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersRadiusId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        client_networks: z
          .string()
          .min(1)
          .meta({
            description:
              'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          })
          .exactOptional(),
        shared_secret: z
          .string()
          .min(1)
          .meta({ description: 'Shared secret between clients and server to hash packets.' })
          .exactOptional(),
        mfa_support: z
          .boolean()
          .meta({
            description:
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
      }),
    )
    .output(RadiusProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersRadiusId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersRadiusId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        client_networks: z
          .string()
          .min(1)
          .meta({
            description:
              'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          })
          .exactOptional(),
        shared_secret: z
          .string()
          .min(1)
          .meta({ description: 'Shared secret between clients and server to hash packets.' })
          .exactOptional(),
        mfa_support: z
          .boolean()
          .meta({
            description:
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
      }),
    )
    .output(RadiusProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadiusIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSaml: t.procedure
    .input(
      z.object({
        acs_url: z.string().exactOptional(),
        assertion_valid_not_before: z.string().exactOptional(),
        assertion_valid_not_on_or_after: z.string().exactOptional(),
        audience: z.string().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        authn_context_class_ref_mapping: z.uuid().exactOptional(),
        authorization_flow: z.uuid().exactOptional(),
        backchannel_application: z.uuid().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        default_relay_state: z.string().exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.\n\n',
        }).exactOptional(),
        encryption_kp: z.uuid().exactOptional(),
        ignore_force_authn: z.boolean().exactOptional(),
        invalidation_flow: z.uuid().exactOptional(),
        is_backchannel: z.boolean().exactOptional(),
        issuer_override: z.string().exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        name_id_mapping: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        search: z.string().exactOptional(),
        session_valid_not_on_or_after: z.string().exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        sign_logout_response: z.boolean().exactOptional(),
        sign_response: z.boolean().exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z.uuid().exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        }).exactOptional(),
        sls_url: z.string().exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.\n\n',
        }).exactOptional(),
        verification_kp: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedSAMLProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSaml: t.procedure
    .input(SAMLProviderRequestSchema)
    .output(SAMLProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SAMLProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersSamlId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        acs_url: z.url().min(1),
        sls_url: z
          .url()
          .meta({
            description: 'Single Logout Service URL where the logout response should be sent.',
          })
          .exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
          })
          .exactOptional(),
        issuer_override: z
          .string()
          .meta({
            description:
              'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
          })
          .exactOptional(),
        assertion_valid_not_before: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          })
          .exactOptional(),
        assertion_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        session_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        name_id_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          })
          .exactOptional(),
        authn_context_class_ref_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          })
          .exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
          })
          .exactOptional(),
        verification_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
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
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.',
        }).exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_response: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        sign_logout_response: z.boolean().exactOptional(),
        ignore_force_authn: z
          .boolean()
          .meta({
            description:
              'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
          })
          .exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.',
        }).exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.',
        }).exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
        }).exactOptional(),
        default_relay_state: z
          .string()
          .meta({ description: 'Default relay_state value for IDP-initiated logins' })
          .exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        jwt_federation_providers: z
          .array(z.int())
          .meta({
            description:
              'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
          })
          .exactOptional(),
      }),
    )
    .output(SAMLProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersSamlId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersSamlId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        acs_url: z.url().min(1).exactOptional(),
        sls_url: z
          .url()
          .meta({
            description: 'Single Logout Service URL where the logout response should be sent.',
          })
          .exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
          })
          .exactOptional(),
        issuer_override: z
          .string()
          .meta({
            description:
              'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
          })
          .exactOptional(),
        assertion_valid_not_before: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          })
          .exactOptional(),
        assertion_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        session_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        name_id_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          })
          .exactOptional(),
        authn_context_class_ref_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          })
          .exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
          })
          .exactOptional(),
        verification_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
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
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.',
        }).exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_response: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        sign_logout_response: z.boolean().exactOptional(),
        ignore_force_authn: z
          .boolean()
          .meta({
            description:
              'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
          })
          .exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.',
        }).exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.',
        }).exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
        }).exactOptional(),
        default_relay_state: z
          .string()
          .meta({ description: 'Default relay_state value for IDP-initiated logins' })
          .exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        jwt_federation_providers: z
          .array(z.int())
          .meta({
            description:
              'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
          })
          .exactOptional(),
      }),
    )
    .output(SAMLProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdMetadata: t.procedure
    .input(
      z.object({
        download: z.boolean().exactOptional(),
        force_binding: ForceBindingEnumSchema.meta({
          description: 'Optionally force the metadata to only include one binding.',
        }).exactOptional(),
        id: z.int(),
      }),
    )
    .output(SAMLMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdPreviewUser: t.procedure
    .input(z.object({ for_user: z.int().exactOptional(), id: z.int() }))
    .output(PropertyMappingPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSamlImportMetadata: t.procedure.output(SAMLProviderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersScim: t.procedure
    .input(
      z.object({
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z.array(z.uuid()).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSCIMProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScim: t.procedure
    .input(SCIMProviderRequestSchema)
    .output(SCIMProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SCIMProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersScimId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        url: z
          .string()
          .min(1)
          .meta({ description: 'Base URL to SCIM requests, usually ends in /v2' }),
        verify_certificates: z.boolean().exactOptional(),
        token: z
          .string()
          .meta({ description: 'Authentication token', writeOnly: true })
          .exactOptional(),
        auth_mode: SCIMAuthenticationModeEnumSchema.exactOptional(),
        auth_basic_user: z
          .string()
          .meta({ description: 'Username used for Basic authentication' })
          .exactOptional(),
        auth_basic_password: z
          .string()
          .meta({ description: 'Password used for Basic authentication', writeOnly: true })
          .exactOptional(),
        auth_oauth: z
          .uuid()
          .nullable()
          .meta({ description: 'OAuth Source used for authentication' })
          .exactOptional(),
        auth_oauth_params: z
          .record(z.string(), z.any())
          .meta({ description: 'Additional OAuth parameters, such as grant_type' })
          .exactOptional(),
        compatibility_mode: CompatibilityModeEnumSchema.meta({
          description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
        }).exactOptional(),
        service_provider_config_cache_timeout: z
          .string()
          .min(1)
          .meta({
            description:
              'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          })
          .exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
      }),
    )
    .output(SCIMProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersScimId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        url: z
          .string()
          .min(1)
          .meta({ description: 'Base URL to SCIM requests, usually ends in /v2' })
          .exactOptional(),
        verify_certificates: z.boolean().exactOptional(),
        token: z
          .string()
          .meta({ description: 'Authentication token', writeOnly: true })
          .exactOptional(),
        auth_mode: SCIMAuthenticationModeEnumSchema.exactOptional(),
        auth_basic_user: z
          .string()
          .meta({ description: 'Username used for Basic authentication' })
          .exactOptional(),
        auth_basic_password: z
          .string()
          .meta({ description: 'Password used for Basic authentication', writeOnly: true })
          .exactOptional(),
        auth_oauth: z
          .uuid()
          .nullable()
          .meta({ description: 'OAuth Source used for authentication' })
          .exactOptional(),
        auth_oauth_params: z
          .record(z.string(), z.any())
          .meta({ description: 'Additional OAuth parameters, such as grant_type' })
          .exactOptional(),
        compatibility_mode: CompatibilityModeEnumSchema.meta({
          description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
        }).exactOptional(),
        service_provider_config_cache_timeout: z
          .string()
          .min(1)
          .meta({
            description:
              'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          })
          .exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
      }),
    )
    .output(SCIMProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimIdSyncObject: t.procedure
    .input(
      z.object({
        id: z.int(),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: z.string().min(1),
        override_dry_run: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SyncObjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimIdSyncStatus: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimGroups: t.procedure
    .input(
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider__id: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSCIMProviderGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimGroups: t.procedure
    .input(SCIMProviderGroupRequestSchema)
    .output(SCIMProviderGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimGroupsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SCIMProviderGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimGroupsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersScimGroupsIdUsedBy: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimUsers: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider__id: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user__id: z.int().exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSCIMProviderUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimUsers: t.procedure
    .input(SCIMProviderUserRequestSchema)
    .output(SCIMProviderUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimUsersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SCIMProviderUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimUsersId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersScimUsersIdUsedBy: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsf: t.procedure
    .input(
      z.object({
        application__isnull: z.boolean().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSSFProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSsf: t.procedure
    .input(SSFProviderRequestSchema)
    .output(SSFProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsfId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SSFProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersSsfId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        signing_key: z.uuid().meta({ description: 'Key used to sign the SSF Events.' }),
        oidc_auth_providers: z.array(z.int()).exactOptional(),
        event_retention: z.string().min(1).exactOptional(),
        push_verify_certificates: z.boolean().exactOptional(),
      }),
    )
    .output(SSFProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersSsfId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersSsfId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        signing_key: z
          .uuid()
          .meta({ description: 'Key used to sign the SSF Events.' })
          .exactOptional(),
        oidc_auth_providers: z.array(z.int()).exactOptional(),
        event_retention: z.string().min(1).exactOptional(),
        push_verify_certificates: z.boolean().exactOptional(),
      }),
    )
    .output(SSFProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsfIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfed: t.procedure
    .input(
      z.object({
        acs_url: z.string().exactOptional(),
        assertion_valid_not_before: z.string().exactOptional(),
        assertion_valid_not_on_or_after: z.string().exactOptional(),
        audience: z.string().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        authn_context_class_ref_mapping: z.uuid().exactOptional(),
        authorization_flow: z.uuid().exactOptional(),
        backchannel_application: z.uuid().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        default_relay_state: z.string().exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.\n\n',
        }).exactOptional(),
        encryption_kp: z.uuid().exactOptional(),
        ignore_force_authn: z.boolean().exactOptional(),
        invalidation_flow: z.uuid().exactOptional(),
        is_backchannel: z.boolean().exactOptional(),
        issuer_override: z.string().exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        name_id_mapping: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        saml_version: WSFedSAMLVersionEnumSchema.meta({
          description:
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
        }).exactOptional(),
        search: z.string().exactOptional(),
        session_valid_not_on_or_after: z.string().exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        sign_logout_response: z.boolean().exactOptional(),
        sign_response: z.boolean().exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z.uuid().exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        }).exactOptional(),
        sls_url: z.string().exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.\n\n',
        }).exactOptional(),
        verification_kp: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedWSFederationProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersWsfed: t.procedure
    .input(WSFederationProviderRequestSchema)
    .output(WSFederationProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(WSFederationProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersWsfedId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        reply_url: z.url().min(1),
        wtrealm: z.string().min(1),
        assertion_valid_not_before: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          })
          .exactOptional(),
        assertion_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        session_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        name_id_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          })
          .exactOptional(),
        authn_context_class_ref_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          })
          .exactOptional(),
        saml_version: WSFedSAMLVersionEnumSchema.meta({
          description:
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
        }).exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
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
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.',
        }).exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
      }),
    )
    .output(WSFederationProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersWsfedId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProvidersWsfedId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        reply_url: z.url().min(1).exactOptional(),
        wtrealm: z.string().min(1).exactOptional(),
        assertion_valid_not_before: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          })
          .exactOptional(),
        assertion_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        session_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        name_id_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          })
          .exactOptional(),
        authn_context_class_ref_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          })
          .exactOptional(),
        saml_version: WSFedSAMLVersionEnumSchema.meta({
          description:
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
        }).exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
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
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.',
        }).exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
      }),
    )
    .output(WSFederationProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdMetadata: t.procedure
    .input(
      z.object({
        download: z.boolean().exactOptional(),
        force_binding: ForceBindingEnumSchema.meta({
          description: 'Optionally force the metadata to only include one binding.',
        }).exactOptional(),
        id: z.int(),
      }),
    )
    .output(SAMLMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdPreviewUser: t.procedure
    .input(z.object({ for_user: z.int().exactOptional(), id: z.int() }))
    .output(PropertyMappingPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
