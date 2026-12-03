import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application__isnull: Schema.optionalKey(Schema.Boolean),
          backchannel: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersAllId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TypeCreateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delegated_subject: Schema.optionalKey(Schema.String),
          exclude_users_service_account: Schema.optionalKey(Schema.Boolean),
          group_filters: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGoogleWorkspaceProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(GoogleWorkspaceProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(GoogleWorkspaceProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(GoogleWorkspaceProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersGoogleWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          property_mappings_group: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Property mappings used for group creation/updating.',
            }),
          ),
          delegated_subject: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 254, {
              expected: 'a string of at most 254 characters',
            }),
          ),
          credentials: Schema.Record(Schema.String, Schema.Unknown),
          scopes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          exclude_users_service_account: Schema.optionalKey(Schema.Boolean),
          group_filters: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Group filters used to define sync-scope for groups.',
            }),
          ),
          user_delete_action: Schema.optionalKey(OutgoingSyncDeleteActionSchema),
          group_delete_action: Schema.optionalKey(OutgoingSyncDeleteActionSchema),
          default_group_email_domain: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          sync_page_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Controls the number of objects synced in a single task' }),
          ),
          sync_page_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Timeout for synchronization of a single page' }),
          ),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, provider will not modify or create objects in the remote system.',
            }),
          ),
          discovery_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, authentik will attempt to discover existing resources in the remote system.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleWorkspaceProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersGoogleWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          property_mappings_group: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Property mappings used for group creation/updating.',
            }),
          ),
          delegated_subject: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          credentials: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          scopes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          exclude_users_service_account: Schema.optionalKey(Schema.Boolean),
          group_filters: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Group filters used to define sync-scope for groups.',
            }),
          ),
          user_delete_action: Schema.optionalKey(OutgoingSyncDeleteActionSchema),
          group_delete_action: Schema.optionalKey(OutgoingSyncDeleteActionSchema),
          default_group_email_domain: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          sync_page_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Controls the number of objects synced in a single task' }),
          ),
          sync_page_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Timeout for synchronization of a single page' }),
          ),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, provider will not modify or create objects in the remote system.',
            }),
          ),
          discovery_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, authentik will attempt to discover existing resources in the remote system.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleWorkspaceProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceIdSyncObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          sync_object_model: SyncObjectModelEnumSchema,
          sync_object_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          override_dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SyncObjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceIdSyncStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SyncStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group__group_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          group__name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGoogleWorkspaceProviderGroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceGroups: t.procedure
    .input(Schema.toStandardSchemaV1(GoogleWorkspaceProviderGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GoogleWorkspaceProviderGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GoogleWorkspaceProviderGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroupsIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          user__username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGoogleWorkspaceProviderUserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceUsers: t.procedure
    .input(Schema.toStandardSchemaV1(GoogleWorkspaceProviderUserRequestSchema))
    .output(Schema.toStandardSchemaV1(GoogleWorkspaceProviderUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GoogleWorkspaceProviderUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsersIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application__isnull: Schema.optionalKey(Schema.Boolean),
          authorization_flow__slug__iexact: Schema.optionalKey(Schema.String),
          base_dn__iexact: Schema.optionalKey(Schema.String),
          certificate__kp_uuid__iexact: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          certificate__name__iexact: Schema.optionalKey(Schema.String),
          gid_start_number__iexact: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name__iexact: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          tls_server_name__iexact: Schema.optionalKey(Schema.String),
          uid_start_number__iexact: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLDAPProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersLdap: t.procedure
    .input(Schema.toStandardSchemaV1(LDAPProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(LDAPProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdapId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(LDAPProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersLdapId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used when authorizing this provider.',
          }),
          invalidation_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used ending the session from a provider.',
          }),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          base_dn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'DN under which objects are accessible.' }),
          ),
          certificate: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          tls_server_name: Schema.optionalKey(Schema.String),
          uid_start_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
            }),
          ),
          gid_start_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
            }),
          ),
          search_mode: Schema.optionalKey(LDAPAPIAccessModeSchema),
          bind_mode: Schema.optionalKey(LDAPAPIAccessModeSchema),
          mfa_support: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LDAPProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersLdapId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersLdapId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used when authorizing this provider.',
            }),
          ),
          invalidation_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used ending the session from a provider.',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          base_dn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'DN under which objects are accessible.' }),
          ),
          certificate: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          tls_server_name: Schema.optionalKey(Schema.String),
          uid_start_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
            }),
          ),
          gid_start_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
            }),
          ),
          search_mode: Schema.optionalKey(LDAPAPIAccessModeSchema),
          bind_mode: Schema.optionalKey(LDAPAPIAccessModeSchema),
          mfa_support: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LDAPProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdapIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclude_users_service_account: Schema.optionalKey(Schema.Boolean),
          group_filters: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedMicrosoftEntraProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntra: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftEntraProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftEntraProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(MicrosoftEntraProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersMicrosoftEntraId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          property_mappings_group: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Property mappings used for group creation/updating.',
            }),
          ),
          client_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          client_secret: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
          tenant_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          exclude_users_service_account: Schema.optionalKey(Schema.Boolean),
          group_filters: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Group filters used to define sync-scope for groups.',
            }),
          ),
          user_delete_action: Schema.optionalKey(OutgoingSyncDeleteActionSchema),
          group_delete_action: Schema.optionalKey(OutgoingSyncDeleteActionSchema),
          sync_page_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Controls the number of objects synced in a single task' }),
          ),
          discovery_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, authentik will attempt to discover existing resources in the remote system.',
            }),
          ),
          sync_page_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Timeout for synchronization of a single page' }),
          ),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, provider will not modify or create objects in the remote system.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftEntraProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersMicrosoftEntraId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          property_mappings_group: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Property mappings used for group creation/updating.',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ writeOnly: true }),
          ),
          tenant_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          exclude_users_service_account: Schema.optionalKey(Schema.Boolean),
          group_filters: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Group filters used to define sync-scope for groups.',
            }),
          ),
          user_delete_action: Schema.optionalKey(OutgoingSyncDeleteActionSchema),
          group_delete_action: Schema.optionalKey(OutgoingSyncDeleteActionSchema),
          sync_page_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Controls the number of objects synced in a single task' }),
          ),
          discovery_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, authentik will attempt to discover existing resources in the remote system.',
            }),
          ),
          sync_page_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Timeout for synchronization of a single page' }),
          ),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, provider will not modify or create objects in the remote system.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftEntraProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraIdSyncObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          sync_object_model: SyncObjectModelEnumSchema,
          sync_object_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          override_dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SyncObjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraIdSyncStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SyncStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group__group_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          group__name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedMicrosoftEntraProviderGroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraGroups: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftEntraProviderGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftEntraProviderGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(MicrosoftEntraProviderGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroupsIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          user__username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedMicrosoftEntraProviderUserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraUsers: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftEntraProviderUserRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftEntraProviderUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(MicrosoftEntraProviderUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsersIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_code_validity: Schema.optionalKey(Schema.String),
          access_token_validity: Schema.optionalKey(Schema.String),
          application: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          authorization_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          client_id: Schema.optionalKey(Schema.String),
          client_type: Schema.optionalKey(
            ClientTypeEnumSchema.annotate({
              description:
                'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
            }),
          ),
          include_claims_in_id_token: Schema.optionalKey(Schema.Boolean),
          issuer_mode: Schema.optionalKey(
            IssuerModeEnumSchema.annotate({
              description: 'Configure how the issuer field of the ID Token should be filled.\n\n',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          refresh_token_validity: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          signing_key: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sub_mode: Schema.optionalKey(
            SubModeEnumSchema.annotate({
              description:
                'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedOAuth2ProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersOauth2: t.procedure
    .input(Schema.toStandardSchemaV1(OAuth2ProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuth2ProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2Dcr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedOAuth2DynamicClientRegistrationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersOauth2Dcr: t.procedure
    .input(Schema.toStandardSchemaV1(OAuth2DynamicClientRegistrationRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuth2DynamicClientRegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(OAuth2DynamicClientRegistrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pbm_uuid: Schema.String.check(Schema.isUUID()),
          provider: Schema.Number.check(Schema.isInt()),
          default_application_group: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Group to assign to automatically created applications.',
            }),
          ),
          override_authorization_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Authorization flow applied to dynamically registered clients.',
            }),
          ),
          override_invalidation_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          override_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Scope mappings applied to dynamically registered clients.',
            }),
          ),
          access_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          refresh_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          allowed_grant_types: Schema.optionalKey(
            Schema.Array(GrantTypeEnumSchema).annotate({
              description: 'If empty, all grant types are allowed.',
            }),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2DynamicClientRegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pbm_uuid: Schema.String.check(Schema.isUUID()),
          provider: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          default_application_group: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Group to assign to automatically created applications.',
            }),
          ),
          override_authorization_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Authorization flow applied to dynamically registered clients.',
            }),
          ),
          override_invalidation_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          override_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Scope mappings applied to dynamically registered clients.',
            }),
          ),
          access_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          refresh_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          allowed_grant_types: Schema.optionalKey(
            Schema.Array(GrantTypeEnumSchema).annotate({
              description: 'If empty, all grant types are allowed.',
            }),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2DynamicClientRegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2Id: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(OAuth2ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersOauth2Id: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used when authorizing this provider.',
          }),
          invalidation_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used ending the session from a provider.',
          }),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          client_type: Schema.optionalKey(
            ClientTypeEnumSchema.annotate({
              description:
                'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
            }),
          ),
          grant_types: Schema.optionalKey(Schema.Array(GrantTypeEnumSchema)),
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          access_code_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          access_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          refresh_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          refresh_token_threshold: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          include_claims_in_id_token: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
            }),
          ),
          signing_key: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Key used to sign the tokens.',
            }),
          ),
          encryption_key: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
            }),
          ),
          redirect_uris: Schema.Array(RedirectURIRequestSchema),
          logout_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          logout_method: Schema.optionalKey(
            OAuth2ProviderLogoutMethodEnumSchema.annotate({
              description:
                'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
            }),
          ),
          sub_mode: Schema.optionalKey(
            SubModeEnumSchema.annotate({
              description:
                'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
            }),
          ),
          issuer_mode: Schema.optionalKey(
            IssuerModeEnumSchema.annotate({
              description: 'Configure how the issuer field of the ID Token should be filled.',
            }),
          ),
          jwt_federation_sources: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2ProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersOauth2Id: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersOauth2Id: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used when authorizing this provider.',
            }),
          ),
          invalidation_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used ending the session from a provider.',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          client_type: Schema.optionalKey(
            ClientTypeEnumSchema.annotate({
              description:
                'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
            }),
          ),
          grant_types: Schema.optionalKey(Schema.Array(GrantTypeEnumSchema)),
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          access_code_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          access_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          refresh_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          refresh_token_threshold: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          include_claims_in_id_token: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
            }),
          ),
          signing_key: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Key used to sign the tokens.',
            }),
          ),
          encryption_key: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
            }),
          ),
          redirect_uris: Schema.optionalKey(Schema.Array(RedirectURIRequestSchema)),
          logout_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          logout_method: Schema.optionalKey(
            OAuth2ProviderLogoutMethodEnumSchema.annotate({
              description:
                'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
            }),
          ),
          sub_mode: Schema.optionalKey(
            SubModeEnumSchema.annotate({
              description:
                'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
            }),
          ),
          issuer_mode: Schema.optionalKey(
            IssuerModeEnumSchema.annotate({
              description: 'Configure how the issuer field of the ID Token should be filled.',
            }),
          ),
          jwt_federation_sources: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2ProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdPreviewUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          for_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyMappingPreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdSetupUrls: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(OAuth2ProviderSetupURLsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application__isnull: Schema.optionalKey(Schema.Boolean),
          authorization_flow__slug__iexact: Schema.optionalKey(Schema.String),
          basic_auth_enabled__iexact: Schema.optionalKey(Schema.Boolean),
          basic_auth_password_attribute__iexact: Schema.optionalKey(Schema.String),
          basic_auth_user_attribute__iexact: Schema.optionalKey(Schema.String),
          certificate__kp_uuid__iexact: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          certificate__name__iexact: Schema.optionalKey(Schema.String),
          cookie_domain__iexact: Schema.optionalKey(Schema.String),
          external_host__iexact: Schema.optionalKey(Schema.String),
          internal_host__iexact: Schema.optionalKey(Schema.String),
          internal_host_ssl_validation__iexact: Schema.optionalKey(Schema.Boolean),
          mode__iexact: Schema.optionalKey(Schema.String),
          name__iexact: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          property_mappings__iexact: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          search: Schema.optionalKey(Schema.String),
          skip_path_regex__iexact: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedProxyProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersProxy: t.procedure
    .input(Schema.toStandardSchemaV1(ProxyProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(ProxyProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ProxyProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersProxyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used when authorizing this provider.',
          }),
          invalidation_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used ending the session from a provider.',
          }),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          internal_host: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          external_host: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          internal_host_ssl_validation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Validate SSL Certificates of upstream servers',
            }),
          ),
          certificate: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          skip_path_regex: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
            }),
          ),
          basic_auth_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set a custom HTTP-Basic Authentication header based on values from authentik.',
            }),
          ),
          basic_auth_password_attribute: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User/Group Attribute used for the password part of the HTTP-Basic Header.',
            }),
          ),
          basic_auth_user_attribute: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
            }),
          ),
          mode: Schema.optionalKey(
            ProxyModeSchema.annotate({
              description:
                'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
            }),
          ),
          intercept_header_auth: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
            }),
          ),
          cookie_domain: Schema.optionalKey(Schema.String),
          jwt_federation_sources: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          access_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          refresh_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersProxyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersProxyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used when authorizing this provider.',
            }),
          ),
          invalidation_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used ending the session from a provider.',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          internal_host: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          external_host: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          internal_host_ssl_validation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Validate SSL Certificates of upstream servers',
            }),
          ),
          certificate: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          skip_path_regex: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
            }),
          ),
          basic_auth_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set a custom HTTP-Basic Authentication header based on values from authentik.',
            }),
          ),
          basic_auth_password_attribute: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User/Group Attribute used for the password part of the HTTP-Basic Header.',
            }),
          ),
          basic_auth_user_attribute: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
            }),
          ),
          mode: Schema.optionalKey(
            ProxyModeSchema.annotate({
              description:
                'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
            }),
          ),
          intercept_header_auth: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
            }),
          ),
          cookie_domain: Schema.optionalKey(Schema.String),
          jwt_federation_sources: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          access_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          refresh_token_validity: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxyIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRac: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application__isnull: Schema.optionalKey(Schema.Boolean),
          name__iexact: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRACProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersRac: t.procedure
    .input(Schema.toStandardSchemaV1(RACProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(RACProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRacId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RACProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersRacId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used when authorizing this provider.',
          }),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          settings: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          access_group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
            }),
          ),
          maximum_connections: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
            }),
          ),
          auth_mode: Schema.optionalKey(RACProviderAuthModeEnumSchema),
          connection_expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
          delete_token_on_disconnect: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When set to true, connection tokens will be deleted upon disconnect.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RACProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersRacId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersRacId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used when authorizing this provider.',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          settings: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          access_group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
            }),
          ),
          maximum_connections: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
            }),
          ),
          auth_mode: Schema.optionalKey(RACProviderAuthModeEnumSchema),
          connection_expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
          delete_token_on_disconnect: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When set to true, connection tokens will be deleted upon disconnect.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RACProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRacIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadius: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application__isnull: Schema.optionalKey(Schema.Boolean),
          authorization_flow__slug__iexact: Schema.optionalKey(Schema.String),
          client_networks__iexact: Schema.optionalKey(Schema.String),
          name__iexact: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRadiusProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersRadius: t.procedure
    .input(Schema.toStandardSchemaV1(RadiusProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(RadiusProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadiusId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RadiusProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersRadiusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used when authorizing this provider.',
          }),
          invalidation_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used ending the session from a provider.',
          }),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          client_networks: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
            }),
          ),
          shared_secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Shared secret between clients and server to hash packets.',
            }),
          ),
          mfa_support: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
            }),
          ),
          certificate: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RadiusProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersRadiusId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersRadiusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used when authorizing this provider.',
            }),
          ),
          invalidation_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used ending the session from a provider.',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          client_networks: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
            }),
          ),
          shared_secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Shared secret between clients and server to hash packets.',
            }),
          ),
          mfa_support: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
            }),
          ),
          certificate: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RadiusProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadiusIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSaml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acs_url: Schema.optionalKey(Schema.String),
          assertion_valid_not_before: Schema.optionalKey(Schema.String),
          assertion_valid_not_on_or_after: Schema.optionalKey(Schema.String),
          audience: Schema.optionalKey(Schema.String),
          authentication_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          authn_context_class_ref_mapping: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          authorization_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          backchannel_application: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          default_name_id_policy: Schema.optionalKey(SAMLNameIDPolicyEnumSchema),
          default_relay_state: Schema.optionalKey(Schema.String),
          digest_algorithm: Schema.optionalKey(DigestAlgorithmEnumSchema),
          encryption_algorithm: Schema.optionalKey(
            EncryptionAlgorithmEnumSchema.annotate({
              description: 'Block cipher used to encrypt the assertion.\n\n',
            }),
          ),
          encryption_kp: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ignore_force_authn: Schema.optionalKey(Schema.Boolean),
          invalidation_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          is_backchannel: Schema.optionalKey(Schema.Boolean),
          issuer_override: Schema.optionalKey(Schema.String),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          logout_method: Schema.optionalKey(
            SAMLLogoutMethodsSchema.annotate({
              description:
                'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          name_id_mapping: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          search: Schema.optionalKey(Schema.String),
          session_valid_not_on_or_after: Schema.optionalKey(Schema.String),
          sign_assertion: Schema.optionalKey(Schema.Boolean),
          sign_logout_request: Schema.optionalKey(Schema.Boolean),
          sign_logout_response: Schema.optionalKey(Schema.Boolean),
          sign_response: Schema.optionalKey(Schema.Boolean),
          signature_algorithm: Schema.optionalKey(SignatureAlgorithmEnumSchema),
          signing_kp: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sls_binding: Schema.optionalKey(
            SAMLBindingsEnumSchema.annotate({
              description:
                'This determines how authentik sends the logout response back to the Service Provider.\n\n',
            }),
          ),
          sls_url: Schema.optionalKey(Schema.String),
          sp_binding: Schema.optionalKey(
            SAMLBindingsEnumSchema.annotate({
              description:
                'This determines how authentik sends the response back to the Service Provider.\n\n',
            }),
          ),
          verification_kp: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSAMLProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSaml: t.procedure
    .input(Schema.toStandardSchemaV1(SAMLProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(SAMLProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SAMLProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersSamlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used when authorizing this provider.',
          }),
          invalidation_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used ending the session from a provider.',
          }),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          acs_url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          sls_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Single Logout Service URL where the logout response should be sent.',
            }),
          ),
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
            }),
          ),
          issuer_override: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
            }),
          ),
          assertion_valid_not_before: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
            }),
          ),
          assertion_valid_not_on_or_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          session_valid_not_on_or_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          name_id_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
            }),
          ),
          authn_context_class_ref_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
            }),
          ),
          digest_algorithm: Schema.optionalKey(DigestAlgorithmEnumSchema),
          signature_algorithm: Schema.optionalKey(SignatureAlgorithmEnumSchema),
          signing_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
            }),
          ),
          verification_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
            }),
          ),
          encryption_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            }),
          ),
          encryption_algorithm: Schema.optionalKey(
            EncryptionAlgorithmEnumSchema.annotate({
              description: 'Block cipher used to encrypt the assertion.',
            }),
          ),
          sign_assertion: Schema.optionalKey(Schema.Boolean),
          sign_response: Schema.optionalKey(Schema.Boolean),
          sign_logout_request: Schema.optionalKey(Schema.Boolean),
          sign_logout_response: Schema.optionalKey(Schema.Boolean),
          ignore_force_authn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
            }),
          ),
          sp_binding: Schema.optionalKey(
            SAMLBindingsEnumSchema.annotate({
              description:
                'This determines how authentik sends the response back to the Service Provider.',
            }),
          ),
          sls_binding: Schema.optionalKey(
            SAMLBindingsEnumSchema.annotate({
              description:
                'This determines how authentik sends the logout response back to the Service Provider.',
            }),
          ),
          logout_method: Schema.optionalKey(
            SAMLLogoutMethodsSchema.annotate({
              description:
                'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
            }),
          ),
          default_relay_state: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default relay_state value for IDP-initiated logins',
            }),
          ),
          default_name_id_policy: Schema.optionalKey(SAMLNameIDPolicyEnumSchema),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersSamlId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersSamlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used when authorizing this provider.',
            }),
          ),
          invalidation_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used ending the session from a provider.',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          acs_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          sls_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Single Logout Service URL where the logout response should be sent.',
            }),
          ),
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
            }),
          ),
          issuer_override: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
            }),
          ),
          assertion_valid_not_before: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
            }),
          ),
          assertion_valid_not_on_or_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          session_valid_not_on_or_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          name_id_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
            }),
          ),
          authn_context_class_ref_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
            }),
          ),
          digest_algorithm: Schema.optionalKey(DigestAlgorithmEnumSchema),
          signature_algorithm: Schema.optionalKey(SignatureAlgorithmEnumSchema),
          signing_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
            }),
          ),
          verification_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
            }),
          ),
          encryption_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            }),
          ),
          encryption_algorithm: Schema.optionalKey(
            EncryptionAlgorithmEnumSchema.annotate({
              description: 'Block cipher used to encrypt the assertion.',
            }),
          ),
          sign_assertion: Schema.optionalKey(Schema.Boolean),
          sign_response: Schema.optionalKey(Schema.Boolean),
          sign_logout_request: Schema.optionalKey(Schema.Boolean),
          sign_logout_response: Schema.optionalKey(Schema.Boolean),
          ignore_force_authn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
            }),
          ),
          sp_binding: Schema.optionalKey(
            SAMLBindingsEnumSchema.annotate({
              description:
                'This determines how authentik sends the response back to the Service Provider.',
            }),
          ),
          sls_binding: Schema.optionalKey(
            SAMLBindingsEnumSchema.annotate({
              description:
                'This determines how authentik sends the logout response back to the Service Provider.',
            }),
          ),
          logout_method: Schema.optionalKey(
            SAMLLogoutMethodsSchema.annotate({
              description:
                'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
            }),
          ),
          default_relay_state: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default relay_state value for IDP-initiated logins',
            }),
          ),
          default_name_id_policy: Schema.optionalKey(SAMLNameIDPolicyEnumSchema),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: Schema.optionalKey(Schema.Boolean),
          force_binding: Schema.optionalKey(
            ForceBindingEnumSchema.annotate({
              description: 'Optionally force the metadata to only include one binding.',
            }),
          ),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdPreviewUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          for_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyMappingPreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSamlImportMetadata: t.procedure
    .output(Schema.toStandardSchemaV1(SAMLProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclude_users_service_account: Schema.optionalKey(Schema.Boolean),
          group_filters: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSCIMProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScim: t.procedure
    .input(Schema.toStandardSchemaV1(SCIMProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(SCIMProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SCIMProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersScimId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          property_mappings_group: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Property mappings used for group creation/updating.',
            }),
          ),
          url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Base URL to SCIM requests, usually ends in /v2' }),
          verify_certificates: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication token', writeOnly: true }),
          ),
          auth_mode: Schema.optionalKey(SCIMAuthenticationModeEnumSchema),
          auth_basic_user: Schema.optionalKey(
            Schema.String.annotate({ description: 'Username used for Basic authentication' }),
          ),
          auth_basic_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password used for Basic authentication',
              writeOnly: true,
            }),
          ),
          auth_oauth: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'OAuth Source used for authentication',
            }),
          ),
          auth_oauth_params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Additional OAuth parameters, such as grant_type',
            }),
          ),
          compatibility_mode: Schema.optionalKey(
            CompatibilityModeEnumSchema.annotate({
              description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
            }),
          ),
          service_provider_config_cache_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
            }),
          ),
          exclude_users_service_account: Schema.optionalKey(Schema.Boolean),
          sync_page_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Controls the number of objects synced in a single task' }),
          ),
          sync_page_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Timeout for synchronization of a single page' }),
          ),
          discovery_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, authentik will attempt to discover existing resources in the remote system.',
            }),
          ),
          group_filters: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Group filters used to define sync-scope for groups.',
            }),
          ),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, provider will not modify or create objects in the remote system.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SCIMProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersScimId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          property_mappings_group: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Property mappings used for group creation/updating.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Base URL to SCIM requests, usually ends in /v2' }),
          ),
          verify_certificates: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication token', writeOnly: true }),
          ),
          auth_mode: Schema.optionalKey(SCIMAuthenticationModeEnumSchema),
          auth_basic_user: Schema.optionalKey(
            Schema.String.annotate({ description: 'Username used for Basic authentication' }),
          ),
          auth_basic_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password used for Basic authentication',
              writeOnly: true,
            }),
          ),
          auth_oauth: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'OAuth Source used for authentication',
            }),
          ),
          auth_oauth_params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Additional OAuth parameters, such as grant_type',
            }),
          ),
          compatibility_mode: Schema.optionalKey(
            CompatibilityModeEnumSchema.annotate({
              description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
            }),
          ),
          service_provider_config_cache_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
            }),
          ),
          exclude_users_service_account: Schema.optionalKey(Schema.Boolean),
          sync_page_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Controls the number of objects synced in a single task' }),
          ),
          sync_page_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Timeout for synchronization of a single page' }),
          ),
          discovery_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, authentik will attempt to discover existing resources in the remote system.',
            }),
          ),
          group_filters: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Group filters used to define sync-scope for groups.',
            }),
          ),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, provider will not modify or create objects in the remote system.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SCIMProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimIdSyncObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          sync_object_model: SyncObjectModelEnumSchema,
          sync_object_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          override_dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SyncObjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimIdSyncStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SyncStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group__group_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          group__name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSCIMProviderGroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimGroups: t.procedure
    .input(Schema.toStandardSchemaV1(SCIMProviderGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(SCIMProviderGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SCIMProviderGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimGroupsIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          user__username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSCIMProviderUserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimUsers: t.procedure
    .input(Schema.toStandardSchemaV1(SCIMProviderUserRequestSchema))
    .output(Schema.toStandardSchemaV1(SCIMProviderUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SCIMProviderUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimUsersIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application__isnull: Schema.optionalKey(Schema.Boolean),
          name__iexact: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSSFProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSsf: t.procedure
    .input(Schema.toStandardSchemaV1(SSFProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(SSFProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsfId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SSFProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersSsfId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          signing_key: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Key used to sign the SSF Events.',
          }),
          oidc_auth_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          event_retention: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          push_verify_certificates: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SSFProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersSsfId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersSsfId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          signing_key: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Key used to sign the SSF Events.',
            }),
          ),
          oidc_auth_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          event_retention: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          push_verify_certificates: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SSFProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsfIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acs_url: Schema.optionalKey(Schema.String),
          assertion_valid_not_before: Schema.optionalKey(Schema.String),
          assertion_valid_not_on_or_after: Schema.optionalKey(Schema.String),
          audience: Schema.optionalKey(Schema.String),
          authentication_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          authn_context_class_ref_mapping: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          authorization_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          backchannel_application: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          default_name_id_policy: Schema.optionalKey(SAMLNameIDPolicyEnumSchema),
          default_relay_state: Schema.optionalKey(Schema.String),
          digest_algorithm: Schema.optionalKey(DigestAlgorithmEnumSchema),
          encryption_algorithm: Schema.optionalKey(
            EncryptionAlgorithmEnumSchema.annotate({
              description: 'Block cipher used to encrypt the assertion.\n\n',
            }),
          ),
          encryption_kp: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ignore_force_authn: Schema.optionalKey(Schema.Boolean),
          invalidation_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          is_backchannel: Schema.optionalKey(Schema.Boolean),
          issuer_override: Schema.optionalKey(Schema.String),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          logout_method: Schema.optionalKey(
            SAMLLogoutMethodsSchema.annotate({
              description:
                'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          name_id_mapping: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          saml_version: Schema.optionalKey(
            WSFedSAMLVersionEnumSchema.annotate({
              description:
                'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
            }),
          ),
          search: Schema.optionalKey(Schema.String),
          session_valid_not_on_or_after: Schema.optionalKey(Schema.String),
          sign_assertion: Schema.optionalKey(Schema.Boolean),
          sign_logout_request: Schema.optionalKey(Schema.Boolean),
          sign_logout_response: Schema.optionalKey(Schema.Boolean),
          sign_response: Schema.optionalKey(Schema.Boolean),
          signature_algorithm: Schema.optionalKey(SignatureAlgorithmEnumSchema),
          signing_kp: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sls_binding: Schema.optionalKey(
            SAMLBindingsEnumSchema.annotate({
              description:
                'This determines how authentik sends the logout response back to the Service Provider.\n\n',
            }),
          ),
          sls_url: Schema.optionalKey(Schema.String),
          sp_binding: Schema.optionalKey(
            SAMLBindingsEnumSchema.annotate({
              description:
                'This determines how authentik sends the response back to the Service Provider.\n\n',
            }),
          ),
          verification_kp: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedWSFederationProviderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersWsfed: t.procedure
    .input(Schema.toStandardSchemaV1(WSFederationProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(WSFederationProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(WSFederationProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersWsfedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used when authorizing this provider.',
          }),
          invalidation_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used ending the session from a provider.',
          }),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          reply_url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          wtrealm: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          assertion_valid_not_before: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
            }),
          ),
          assertion_valid_not_on_or_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          session_valid_not_on_or_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          name_id_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
            }),
          ),
          authn_context_class_ref_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
            }),
          ),
          saml_version: Schema.optionalKey(
            WSFedSAMLVersionEnumSchema.annotate({
              description:
                'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
            }),
          ),
          digest_algorithm: Schema.optionalKey(DigestAlgorithmEnumSchema),
          signature_algorithm: Schema.optionalKey(SignatureAlgorithmEnumSchema),
          signing_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
            }),
          ),
          encryption_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            }),
          ),
          encryption_algorithm: Schema.optionalKey(
            EncryptionAlgorithmEnumSchema.annotate({
              description: 'Block cipher used to encrypt the assertion.',
            }),
          ),
          sign_assertion: Schema.optionalKey(Schema.Boolean),
          sign_logout_request: Schema.optionalKey(Schema.Boolean),
          default_name_id_policy: Schema.optionalKey(SAMLNameIDPolicyEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WSFederationProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersWsfedId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersWsfedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            }),
          ),
          authorization_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used when authorizing this provider.',
            }),
          ),
          invalidation_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used ending the session from a provider.',
            }),
          ),
          property_mappings: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          reply_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          wtrealm: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          assertion_valid_not_before: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
            }),
          ),
          assertion_valid_not_on_or_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          session_valid_not_on_or_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
          name_id_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
            }),
          ),
          authn_context_class_ref_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
            }),
          ),
          saml_version: Schema.optionalKey(
            WSFedSAMLVersionEnumSchema.annotate({
              description:
                'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
            }),
          ),
          digest_algorithm: Schema.optionalKey(DigestAlgorithmEnumSchema),
          signature_algorithm: Schema.optionalKey(SignatureAlgorithmEnumSchema),
          signing_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
            }),
          ),
          encryption_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            }),
          ),
          encryption_algorithm: Schema.optionalKey(
            EncryptionAlgorithmEnumSchema.annotate({
              description: 'Block cipher used to encrypt the assertion.',
            }),
          ),
          sign_assertion: Schema.optionalKey(Schema.Boolean),
          sign_logout_request: Schema.optionalKey(Schema.Boolean),
          default_name_id_policy: Schema.optionalKey(SAMLNameIDPolicyEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WSFederationProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: Schema.optionalKey(Schema.Boolean),
          force_binding: Schema.optionalKey(
            ForceBindingEnumSchema.annotate({
              description: 'Optionally force the metadata to only include one binding.',
            }),
          ),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdPreviewUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          for_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyMappingPreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
