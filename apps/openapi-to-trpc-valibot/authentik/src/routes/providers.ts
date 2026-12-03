import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          application__isnull: v.boolean(),
          backchannel: v.boolean(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
    )
    .output(PaginatedProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersAllId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersAllTypes: t.procedure.output(v.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersGoogleWorkspace: t.procedure
    .input(
      v.partial(
        v.object({
          delegated_subject: v.string(),
          exclude_users_service_account: v.boolean(),
          group_filters: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GoogleWorkspaceProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersGoogleWorkspaceId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        property_mappings_group: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Property mappings used for group creation/updating.'),
          ),
        ),
        delegated_subject: v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(254)),
        credentials: v.record(v.string(), v.any()),
        scopes: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        exclude_users_service_account: v.optional(v.boolean()),
        group_filters: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Group filters used to define sync-scope for groups.'),
          ),
        ),
        user_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
        group_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
        default_group_email_domain: v.pipe(v.string(), v.minCodePoints(1)),
        sync_page_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
            v.description('Controls the number of objects synced in a single task'),
          ),
        ),
        sync_page_timeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Timeout for synchronization of a single page'),
          ),
        ),
        dry_run: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, provider will not modify or create objects in the remote system.',
            ),
          ),
        ),
        discovery_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleWorkspaceProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersGoogleWorkspaceId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        property_mappings_group: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Property mappings used for group creation/updating.'),
          ),
        ),
        delegated_subject: v.optional(
          v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(254)),
        ),
        credentials: v.optional(v.record(v.string(), v.any())),
        scopes: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        exclude_users_service_account: v.optional(v.boolean()),
        group_filters: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Group filters used to define sync-scope for groups.'),
          ),
        ),
        user_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
        group_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
        default_group_email_domain: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        sync_page_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
            v.description('Controls the number of objects synced in a single task'),
          ),
        ),
        sync_page_timeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Timeout for synchronization of a single page'),
          ),
        ),
        dry_run: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, provider will not modify or create objects in the remote system.',
            ),
          ),
        ),
        discovery_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleWorkspaceProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersGoogleWorkspaceIdSyncObject: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: v.pipe(v.string(), v.minCodePoints(1)),
        override_dry_run: v.optional(v.boolean(), false),
      }),
    )
    .output(SyncObjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceIdSyncStatus: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroups: t.procedure
    .input(
      v.partial(
        v.object({
          group__group_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group__name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          provider__id: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GoogleWorkspaceProviderGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceGroupsIdUsedBy: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsers: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          provider__id: v.pipe(v.number(), v.integer()),
          search: v.string(),
          user__id: v.pipe(v.number(), v.integer()),
          user__username: v.string(),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GoogleWorkspaceProviderUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersGoogleWorkspaceUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersGoogleWorkspaceUsersIdUsedBy: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdap: t.procedure
    .input(
      v.partial(
        v.object({
          application__isnull: v.boolean(),
          authorization_flow__slug__iexact: v.string(),
          base_dn__iexact: v.string(),
          certificate__kp_uuid__iexact: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          certificate__name__iexact: v.string(),
          gid_start_number__iexact: v.pipe(v.number(), v.integer()),
          name__iexact: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          tls_server_name__iexact: v.string(),
          uid_start_number__iexact: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(LDAPProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersLdapId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
        invalidation_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        base_dn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('DN under which objects are accessible.'),
          ),
        ),
        certificate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        tls_server_name: v.optional(v.string()),
        uid_start_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
            ),
          ),
        ),
        gid_start_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
            ),
          ),
        ),
        search_mode: v.optional(LDAPAPIAccessModeSchema),
        bind_mode: v.optional(LDAPAPIAccessModeSchema),
        mfa_support: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
            ),
          ),
        ),
      }),
    )
    .output(LDAPProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersLdapId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersLdapId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used when authorizing this provider.'),
          ),
        ),
        invalidation_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used ending the session from a provider.'),
          ),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        base_dn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('DN under which objects are accessible.'),
          ),
        ),
        certificate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        tls_server_name: v.optional(v.string()),
        uid_start_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
            ),
          ),
        ),
        gid_start_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
            ),
          ),
        ),
        search_mode: v.optional(LDAPAPIAccessModeSchema),
        bind_mode: v.optional(LDAPAPIAccessModeSchema),
        mfa_support: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
            ),
          ),
        ),
      }),
    )
    .output(LDAPProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersLdapIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntra: t.procedure
    .input(
      v.partial(
        v.object({
          exclude_users_service_account: v.boolean(),
          group_filters: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(MicrosoftEntraProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersMicrosoftEntraId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        property_mappings_group: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Property mappings used for group creation/updating.'),
          ),
        ),
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        client_secret: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ writeOnly: true }),
        ),
        tenant_id: v.pipe(v.string(), v.minCodePoints(1)),
        exclude_users_service_account: v.optional(v.boolean()),
        group_filters: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Group filters used to define sync-scope for groups.'),
          ),
        ),
        user_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
        group_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
        sync_page_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
            v.description('Controls the number of objects synced in a single task'),
          ),
        ),
        discovery_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
            ),
          ),
        ),
        sync_page_timeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Timeout for synchronization of a single page'),
          ),
        ),
        dry_run: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, provider will not modify or create objects in the remote system.',
            ),
          ),
        ),
      }),
    )
    .output(MicrosoftEntraProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersMicrosoftEntraId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        property_mappings_group: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Property mappings used for group creation/updating.'),
          ),
        ),
        client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        client_secret: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
        ),
        tenant_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        exclude_users_service_account: v.optional(v.boolean()),
        group_filters: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Group filters used to define sync-scope for groups.'),
          ),
        ),
        user_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
        group_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
        sync_page_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
            v.description('Controls the number of objects synced in a single task'),
          ),
        ),
        discovery_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
            ),
          ),
        ),
        sync_page_timeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Timeout for synchronization of a single page'),
          ),
        ),
        dry_run: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, provider will not modify or create objects in the remote system.',
            ),
          ),
        ),
      }),
    )
    .output(MicrosoftEntraProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersMicrosoftEntraIdSyncObject: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: v.pipe(v.string(), v.minCodePoints(1)),
        override_dry_run: v.optional(v.boolean(), false),
      }),
    )
    .output(SyncObjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraIdSyncStatus: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroups: t.procedure
    .input(
      v.partial(
        v.object({
          group__group_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group__name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          provider__id: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MicrosoftEntraProviderGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraGroupsIdUsedBy: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsers: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          provider__id: v.pipe(v.number(), v.integer()),
          search: v.string(),
          user__id: v.pipe(v.number(), v.integer()),
          user__username: v.string(),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MicrosoftEntraProviderUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersMicrosoftEntraUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersMicrosoftEntraUsersIdUsedBy: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2: t.procedure
    .input(
      v.partial(
        v.object({
          access_code_validity: v.string(),
          access_token_validity: v.string(),
          application: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          authorization_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          client_id: v.string(),
          client_type: v.pipe(
            ClientTypeEnumSchema,
            v.description(
              'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
            ),
          ),
          include_claims_in_id_token: v.boolean(),
          issuer_mode: v.pipe(
            IssuerModeEnumSchema,
            v.description('Configure how the issuer field of the ID Token should be filled.\n\n'),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          property_mappings: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          refresh_token_validity: v.string(),
          search: v.string(),
          signing_key: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          sub_mode: v.pipe(
            SubModeEnumSchema,
            v.description(
              'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          provider: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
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
    .input(
      v.object({
        pbm_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OAuth2DynamicClientRegistrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      v.object({
        pbm_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        provider: v.pipe(v.number(), v.integer()),
        default_application_group: v.optional(
          v.pipe(
            v.string(),
            v.description('Group to assign to automatically created applications.'),
          ),
        ),
        override_authorization_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Authorization flow applied to dynamically registered clients.'),
          ),
        ),
        override_invalidation_flow: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        override_property_mappings: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Scope mappings applied to dynamically registered clients.'),
          ),
        ),
        access_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        refresh_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        allowed_grant_types: v.optional(
          v.pipe(
            v.array(GrantTypeEnumSchema),
            v.description('If empty, all grant types are allowed.'),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
      }),
    )
    .output(OAuth2DynamicClientRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      v.object({
        pbm_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersOauth2DcrPbmUuid: t.procedure
    .input(
      v.object({
        pbm_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        provider: v.optional(v.pipe(v.number(), v.integer())),
        default_application_group: v.optional(
          v.pipe(
            v.string(),
            v.description('Group to assign to automatically created applications.'),
          ),
        ),
        override_authorization_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Authorization flow applied to dynamically registered clients.'),
          ),
        ),
        override_invalidation_flow: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        override_property_mappings: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Scope mappings applied to dynamically registered clients.'),
          ),
        ),
        access_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        refresh_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        allowed_grant_types: v.optional(
          v.pipe(
            v.array(GrantTypeEnumSchema),
            v.description('If empty, all grant types are allowed.'),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
      }),
    )
    .output(OAuth2DynamicClientRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2Id: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(OAuth2ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersOauth2Id: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
        invalidation_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        client_type: v.optional(
          v.pipe(
            ClientTypeEnumSchema,
            v.description(
              'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
            ),
          ),
        ),
        grant_types: v.optional(v.array(GrantTypeEnumSchema)),
        client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        client_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        access_code_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        access_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        refresh_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        refresh_token_threshold: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        include_claims_in_id_token: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
            ),
          ),
        ),
        signing_key: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Key used to sign the tokens.'),
          ),
        ),
        encryption_key: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
            ),
          ),
        ),
        redirect_uris: v.array(RedirectURIRequestSchema),
        logout_uri: v.optional(v.pipe(v.string(), v.url())),
        logout_method: v.optional(
          v.pipe(
            OAuth2ProviderLogoutMethodEnumSchema,
            v.description(
              'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
            ),
          ),
        ),
        sub_mode: v.optional(
          v.pipe(
            SubModeEnumSchema,
            v.description(
              'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
            ),
          ),
        ),
        issuer_mode: v.optional(
          v.pipe(
            IssuerModeEnumSchema,
            v.description('Configure how the issuer field of the ID Token should be filled.'),
          ),
        ),
        jwt_federation_sources: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(OAuth2ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersOauth2Id: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersOauth2Id: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used when authorizing this provider.'),
          ),
        ),
        invalidation_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used ending the session from a provider.'),
          ),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        client_type: v.optional(
          v.pipe(
            ClientTypeEnumSchema,
            v.description(
              'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
            ),
          ),
        ),
        grant_types: v.optional(v.array(GrantTypeEnumSchema)),
        client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        client_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        access_code_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        access_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        refresh_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        refresh_token_threshold: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        include_claims_in_id_token: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
            ),
          ),
        ),
        signing_key: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Key used to sign the tokens.'),
          ),
        ),
        encryption_key: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
            ),
          ),
        ),
        redirect_uris: v.optional(v.array(RedirectURIRequestSchema)),
        logout_uri: v.optional(v.pipe(v.string(), v.url())),
        logout_method: v.optional(
          v.pipe(
            OAuth2ProviderLogoutMethodEnumSchema,
            v.description(
              'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
            ),
          ),
        ),
        sub_mode: v.optional(
          v.pipe(
            SubModeEnumSchema,
            v.description(
              'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
            ),
          ),
        ),
        issuer_mode: v.optional(
          v.pipe(
            IssuerModeEnumSchema,
            v.description('Configure how the issuer field of the ID Token should be filled.'),
          ),
        ),
        jwt_federation_sources: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(OAuth2ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdPreviewUser: t.procedure
    .input(
      v.object({
        for_user: v.optional(v.pipe(v.number(), v.integer())),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PropertyMappingPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdSetupUrls: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(OAuth2ProviderSetupURLsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersOauth2IdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxy: t.procedure
    .input(
      v.partial(
        v.object({
          application__isnull: v.boolean(),
          authorization_flow__slug__iexact: v.string(),
          basic_auth_enabled__iexact: v.boolean(),
          basic_auth_password_attribute__iexact: v.string(),
          basic_auth_user_attribute__iexact: v.string(),
          certificate__kp_uuid__iexact: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          certificate__name__iexact: v.string(),
          cookie_domain__iexact: v.string(),
          external_host__iexact: v.string(),
          internal_host__iexact: v.string(),
          internal_host_ssl_validation__iexact: v.boolean(),
          mode__iexact: v.string(),
          name__iexact: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          property_mappings__iexact: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          search: v.string(),
          skip_path_regex__iexact: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ProxyProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersProxyId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
        invalidation_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        internal_host: v.optional(v.pipe(v.string(), v.url())),
        external_host: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
        internal_host_ssl_validation: v.optional(
          v.pipe(v.boolean(), v.description('Validate SSL Certificates of upstream servers')),
        ),
        certificate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        skip_path_regex: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
            ),
          ),
        ),
        basic_auth_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set a custom HTTP-Basic Authentication header based on values from authentik.',
            ),
          ),
        ),
        basic_auth_password_attribute: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User/Group Attribute used for the password part of the HTTP-Basic Header.',
            ),
          ),
        ),
        basic_auth_user_attribute: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
            ),
          ),
        ),
        mode: v.optional(
          v.pipe(
            ProxyModeSchema,
            v.description(
              'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
            ),
          ),
        ),
        intercept_header_auth: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
            ),
          ),
        ),
        cookie_domain: v.optional(v.string()),
        jwt_federation_sources: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        access_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        refresh_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
      }),
    )
    .output(ProxyProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersProxyId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersProxyId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used when authorizing this provider.'),
          ),
        ),
        invalidation_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used ending the session from a provider.'),
          ),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        internal_host: v.optional(v.pipe(v.string(), v.url())),
        external_host: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
        internal_host_ssl_validation: v.optional(
          v.pipe(v.boolean(), v.description('Validate SSL Certificates of upstream servers')),
        ),
        certificate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        skip_path_regex: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
            ),
          ),
        ),
        basic_auth_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set a custom HTTP-Basic Authentication header based on values from authentik.',
            ),
          ),
        ),
        basic_auth_password_attribute: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User/Group Attribute used for the password part of the HTTP-Basic Header.',
            ),
          ),
        ),
        basic_auth_user_attribute: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
            ),
          ),
        ),
        mode: v.optional(
          v.pipe(
            ProxyModeSchema,
            v.description(
              'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
            ),
          ),
        ),
        intercept_header_auth: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
            ),
          ),
        ),
        cookie_domain: v.optional(v.string()),
        jwt_federation_sources: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        access_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        refresh_token_validity: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
      }),
    )
    .output(ProxyProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProxyIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRac: t.procedure
    .input(
      v.partial(
        v.object({
          application__isnull: v.boolean(),
          name__iexact: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RACProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersRacId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        settings: v.optional(v.record(v.string(), v.any())),
        access_group: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
            ),
          ),
        ),
        maximum_connections: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
            ),
          ),
        ),
        auth_mode: v.optional(RACProviderAuthModeEnumSchema),
        connection_expiry: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
            ),
          ),
        ),
        delete_token_on_disconnect: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When set to true, connection tokens will be deleted upon disconnect.'),
          ),
        ),
      }),
    )
    .output(RACProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersRacId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersRacId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used when authorizing this provider.'),
          ),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        settings: v.optional(v.record(v.string(), v.any())),
        access_group: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
            ),
          ),
        ),
        maximum_connections: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
            ),
          ),
        ),
        auth_mode: v.optional(RACProviderAuthModeEnumSchema),
        connection_expiry: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
            ),
          ),
        ),
        delete_token_on_disconnect: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When set to true, connection tokens will be deleted upon disconnect.'),
          ),
        ),
      }),
    )
    .output(RACProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRacIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadius: t.procedure
    .input(
      v.partial(
        v.object({
          application__isnull: v.boolean(),
          authorization_flow__slug__iexact: v.string(),
          client_networks__iexact: v.string(),
          name__iexact: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RadiusProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersRadiusId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
        invalidation_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        client_networks: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
            ),
          ),
        ),
        shared_secret: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Shared secret between clients and server to hash packets.'),
          ),
        ),
        mfa_support: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
            ),
          ),
        ),
        certificate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(RadiusProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersRadiusId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersRadiusId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used when authorizing this provider.'),
          ),
        ),
        invalidation_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used ending the session from a provider.'),
          ),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        client_networks: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
            ),
          ),
        ),
        shared_secret: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Shared secret between clients and server to hash packets.'),
          ),
        ),
        mfa_support: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
            ),
          ),
        ),
        certificate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(RadiusProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersRadiusIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSaml: t.procedure
    .input(
      v.partial(
        v.object({
          acs_url: v.string(),
          assertion_valid_not_before: v.string(),
          assertion_valid_not_on_or_after: v.string(),
          audience: v.string(),
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          authn_context_class_ref_mapping: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          authorization_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          backchannel_application: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          default_name_id_policy: SAMLNameIDPolicyEnumSchema,
          default_relay_state: v.string(),
          digest_algorithm: DigestAlgorithmEnumSchema,
          encryption_algorithm: v.pipe(
            EncryptionAlgorithmEnumSchema,
            v.description('Block cipher used to encrypt the assertion.\n\n'),
          ),
          encryption_kp: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ignore_force_authn: v.boolean(),
          invalidation_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          is_backchannel: v.boolean(),
          issuer_override: v.string(),
          jwt_federation_providers: v.array(v.pipe(v.number(), v.integer())),
          logout_method: v.pipe(
            SAMLLogoutMethodsSchema,
            v.description(
              'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
            ),
          ),
          name: v.string(),
          name_id_mapping: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          property_mappings: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          search: v.string(),
          session_valid_not_on_or_after: v.string(),
          sign_assertion: v.boolean(),
          sign_logout_request: v.boolean(),
          sign_logout_response: v.boolean(),
          sign_response: v.boolean(),
          signature_algorithm: SignatureAlgorithmEnumSchema,
          signing_kp: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          sls_binding: v.pipe(
            SAMLBindingsEnumSchema,
            v.description(
              'This determines how authentik sends the logout response back to the Service Provider.\n\n',
            ),
          ),
          sls_url: v.string(),
          sp_binding: v.pipe(
            SAMLBindingsEnumSchema,
            v.description(
              'This determines how authentik sends the response back to the Service Provider.\n\n',
            ),
          ),
          verification_kp: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SAMLProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersSamlId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
        invalidation_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        acs_url: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
        sls_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Single Logout Service URL where the logout response should be sent.'),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
            ),
          ),
        ),
        issuer_override: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
            ),
          ),
        ),
        assertion_valid_not_before: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
            ),
          ),
        ),
        assertion_valid_not_on_or_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        session_valid_not_on_or_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        name_id_mapping: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
            ),
          ),
        ),
        authn_context_class_ref_mapping: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
            ),
          ),
        ),
        digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
        signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
        signing_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Keypair used to sign outgoing Responses going to the Service Provider.'),
          ),
        ),
        verification_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
            ),
          ),
        ),
        encryption_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            ),
          ),
        ),
        encryption_algorithm: v.optional(
          v.pipe(
            EncryptionAlgorithmEnumSchema,
            v.description('Block cipher used to encrypt the assertion.'),
          ),
        ),
        sign_assertion: v.optional(v.boolean()),
        sign_response: v.optional(v.boolean()),
        sign_logout_request: v.optional(v.boolean()),
        sign_logout_response: v.optional(v.boolean()),
        ignore_force_authn: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
            ),
          ),
        ),
        sp_binding: v.optional(
          v.pipe(
            SAMLBindingsEnumSchema,
            v.description(
              'This determines how authentik sends the response back to the Service Provider.',
            ),
          ),
        ),
        sls_binding: v.optional(
          v.pipe(
            SAMLBindingsEnumSchema,
            v.description(
              'This determines how authentik sends the logout response back to the Service Provider.',
            ),
          ),
        ),
        logout_method: v.optional(
          v.pipe(
            SAMLLogoutMethodsSchema,
            v.description(
              'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
            ),
          ),
        ),
        default_relay_state: v.optional(
          v.pipe(v.string(), v.description('Default relay_state value for IDP-initiated logins')),
        ),
        default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
        jwt_federation_providers: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
            ),
          ),
        ),
      }),
    )
    .output(SAMLProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersSamlId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersSamlId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used when authorizing this provider.'),
          ),
        ),
        invalidation_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used ending the session from a provider.'),
          ),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        acs_url: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
        sls_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Single Logout Service URL where the logout response should be sent.'),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
            ),
          ),
        ),
        issuer_override: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
            ),
          ),
        ),
        assertion_valid_not_before: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
            ),
          ),
        ),
        assertion_valid_not_on_or_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        session_valid_not_on_or_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        name_id_mapping: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
            ),
          ),
        ),
        authn_context_class_ref_mapping: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
            ),
          ),
        ),
        digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
        signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
        signing_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Keypair used to sign outgoing Responses going to the Service Provider.'),
          ),
        ),
        verification_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
            ),
          ),
        ),
        encryption_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            ),
          ),
        ),
        encryption_algorithm: v.optional(
          v.pipe(
            EncryptionAlgorithmEnumSchema,
            v.description('Block cipher used to encrypt the assertion.'),
          ),
        ),
        sign_assertion: v.optional(v.boolean()),
        sign_response: v.optional(v.boolean()),
        sign_logout_request: v.optional(v.boolean()),
        sign_logout_response: v.optional(v.boolean()),
        ignore_force_authn: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
            ),
          ),
        ),
        sp_binding: v.optional(
          v.pipe(
            SAMLBindingsEnumSchema,
            v.description(
              'This determines how authentik sends the response back to the Service Provider.',
            ),
          ),
        ),
        sls_binding: v.optional(
          v.pipe(
            SAMLBindingsEnumSchema,
            v.description(
              'This determines how authentik sends the logout response back to the Service Provider.',
            ),
          ),
        ),
        logout_method: v.optional(
          v.pipe(
            SAMLLogoutMethodsSchema,
            v.description(
              'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
            ),
          ),
        ),
        default_relay_state: v.optional(
          v.pipe(v.string(), v.description('Default relay_state value for IDP-initiated logins')),
        ),
        default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
        jwt_federation_providers: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
            ),
          ),
        ),
      }),
    )
    .output(SAMLProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdMetadata: t.procedure
    .input(
      v.object({
        download: v.optional(v.boolean()),
        force_binding: v.optional(
          v.pipe(
            ForceBindingEnumSchema,
            v.description('Optionally force the metadata to only include one binding.'),
          ),
        ),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(SAMLMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdPreviewUser: t.procedure
    .input(
      v.object({
        for_user: v.optional(v.pipe(v.number(), v.integer())),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PropertyMappingPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSamlIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersSamlImportMetadata: t.procedure.output(SAMLProviderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersScim: t.procedure
    .input(
      v.partial(
        v.object({
          exclude_users_service_account: v.boolean(),
          group_filters: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          url: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SCIMProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersScimId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        property_mappings_group: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Property mappings used for group creation/updating.'),
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Base URL to SCIM requests, usually ends in /v2'),
        ),
        verify_certificates: v.optional(v.boolean()),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description('Authentication token'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        auth_mode: v.optional(SCIMAuthenticationModeEnumSchema),
        auth_basic_user: v.optional(
          v.pipe(v.string(), v.description('Username used for Basic authentication')),
        ),
        auth_basic_password: v.optional(
          v.pipe(
            v.string(),
            v.description('Password used for Basic authentication'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        auth_oauth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('OAuth Source used for authentication'),
          ),
        ),
        auth_oauth_params: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('Additional OAuth parameters, such as grant_type'),
          ),
        ),
        compatibility_mode: v.optional(
          v.pipe(
            CompatibilityModeEnumSchema,
            v.description('Alter authentik behavior for vendor-specific SCIM implementations.'),
          ),
        ),
        service_provider_config_cache_timeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
            ),
          ),
        ),
        exclude_users_service_account: v.optional(v.boolean()),
        sync_page_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
            v.description('Controls the number of objects synced in a single task'),
          ),
        ),
        sync_page_timeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Timeout for synchronization of a single page'),
          ),
        ),
        discovery_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
            ),
          ),
        ),
        group_filters: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Group filters used to define sync-scope for groups.'),
          ),
        ),
        dry_run: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, provider will not modify or create objects in the remote system.',
            ),
          ),
        ),
      }),
    )
    .output(SCIMProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersScimId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        property_mappings_group: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Property mappings used for group creation/updating.'),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Base URL to SCIM requests, usually ends in /v2'),
          ),
        ),
        verify_certificates: v.optional(v.boolean()),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description('Authentication token'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        auth_mode: v.optional(SCIMAuthenticationModeEnumSchema),
        auth_basic_user: v.optional(
          v.pipe(v.string(), v.description('Username used for Basic authentication')),
        ),
        auth_basic_password: v.optional(
          v.pipe(
            v.string(),
            v.description('Password used for Basic authentication'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        auth_oauth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('OAuth Source used for authentication'),
          ),
        ),
        auth_oauth_params: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('Additional OAuth parameters, such as grant_type'),
          ),
        ),
        compatibility_mode: v.optional(
          v.pipe(
            CompatibilityModeEnumSchema,
            v.description('Alter authentik behavior for vendor-specific SCIM implementations.'),
          ),
        ),
        service_provider_config_cache_timeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
            ),
          ),
        ),
        exclude_users_service_account: v.optional(v.boolean()),
        sync_page_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
            v.description('Controls the number of objects synced in a single task'),
          ),
        ),
        sync_page_timeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Timeout for synchronization of a single page'),
          ),
        ),
        discovery_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
            ),
          ),
        ),
        group_filters: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Group filters used to define sync-scope for groups.'),
          ),
        ),
        dry_run: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, provider will not modify or create objects in the remote system.',
            ),
          ),
        ),
      }),
    )
    .output(SCIMProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvidersScimIdSyncObject: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: v.pipe(v.string(), v.minCodePoints(1)),
        override_dry_run: v.optional(v.boolean(), false),
      }),
    )
    .output(SyncObjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimIdSyncStatus: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimGroups: t.procedure
    .input(
      v.partial(
        v.object({
          group__group_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group__name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          provider__id: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SCIMProviderGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimGroupsIdUsedBy: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimUsers: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          provider__id: v.pipe(v.number(), v.integer()),
          search: v.string(),
          user__id: v.pipe(v.number(), v.integer()),
          user__username: v.string(),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SCIMProviderUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersScimUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersScimUsersIdUsedBy: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsf: t.procedure
    .input(
      v.partial(
        v.object({
          application__isnull: v.boolean(),
          name__iexact: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SSFProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersSsfId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        signing_key: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Key used to sign the SSF Events.'),
        ),
        oidc_auth_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        event_retention: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        push_verify_certificates: v.optional(v.boolean()),
      }),
    )
    .output(SSFProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersSsfId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersSsfId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        signing_key: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Key used to sign the SSF Events.'),
          ),
        ),
        oidc_auth_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        event_retention: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        push_verify_certificates: v.optional(v.boolean()),
      }),
    )
    .output(SSFProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSsfIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfed: t.procedure
    .input(
      v.partial(
        v.object({
          acs_url: v.string(),
          assertion_valid_not_before: v.string(),
          assertion_valid_not_on_or_after: v.string(),
          audience: v.string(),
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          authn_context_class_ref_mapping: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          authorization_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          backchannel_application: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          default_name_id_policy: SAMLNameIDPolicyEnumSchema,
          default_relay_state: v.string(),
          digest_algorithm: DigestAlgorithmEnumSchema,
          encryption_algorithm: v.pipe(
            EncryptionAlgorithmEnumSchema,
            v.description('Block cipher used to encrypt the assertion.\n\n'),
          ),
          encryption_kp: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ignore_force_authn: v.boolean(),
          invalidation_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          is_backchannel: v.boolean(),
          issuer_override: v.string(),
          jwt_federation_providers: v.array(v.pipe(v.number(), v.integer())),
          logout_method: v.pipe(
            SAMLLogoutMethodsSchema,
            v.description(
              'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
            ),
          ),
          name: v.string(),
          name_id_mapping: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          property_mappings: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          saml_version: v.pipe(
            WSFedSAMLVersionEnumSchema,
            v.description(
              'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
            ),
          ),
          search: v.string(),
          session_valid_not_on_or_after: v.string(),
          sign_assertion: v.boolean(),
          sign_logout_request: v.boolean(),
          sign_logout_response: v.boolean(),
          sign_response: v.boolean(),
          signature_algorithm: SignatureAlgorithmEnumSchema,
          signing_kp: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          sls_binding: v.pipe(
            SAMLBindingsEnumSchema,
            v.description(
              'This determines how authentik sends the logout response back to the Service Provider.\n\n',
            ),
          ),
          sls_url: v.string(),
          sp_binding: v.pipe(
            SAMLBindingsEnumSchema,
            v.description(
              'This determines how authentik sends the response back to the Service Provider.\n\n',
            ),
          ),
          verification_kp: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(WSFederationProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProvidersWsfedId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
        invalidation_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        reply_url: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
        wtrealm: v.pipe(v.string(), v.minCodePoints(1)),
        assertion_valid_not_before: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
            ),
          ),
        ),
        assertion_valid_not_on_or_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        session_valid_not_on_or_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        name_id_mapping: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
            ),
          ),
        ),
        authn_context_class_ref_mapping: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
            ),
          ),
        ),
        saml_version: v.optional(
          v.pipe(
            WSFedSAMLVersionEnumSchema,
            v.description(
              'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
            ),
          ),
        ),
        digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
        signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
        signing_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Keypair used to sign outgoing Responses going to the Service Provider.'),
          ),
        ),
        encryption_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            ),
          ),
        ),
        encryption_algorithm: v.optional(
          v.pipe(
            EncryptionAlgorithmEnumSchema,
            v.description('Block cipher used to encrypt the assertion.'),
          ),
        ),
        sign_assertion: v.optional(v.boolean()),
        sign_logout_request: v.optional(v.boolean()),
        default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
      }),
    )
    .output(WSFederationProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvidersWsfedId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvidersWsfedId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        authentication_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
            ),
          ),
        ),
        authorization_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used when authorizing this provider.'),
          ),
        ),
        invalidation_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used ending the session from a provider.'),
          ),
        ),
        property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        reply_url: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
        wtrealm: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        assertion_valid_not_before: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
            ),
          ),
        ),
        assertion_valid_not_on_or_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        session_valid_not_on_or_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
            ),
          ),
        ),
        name_id_mapping: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
            ),
          ),
        ),
        authn_context_class_ref_mapping: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
            ),
          ),
        ),
        saml_version: v.optional(
          v.pipe(
            WSFedSAMLVersionEnumSchema,
            v.description(
              'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
            ),
          ),
        ),
        digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
        signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
        signing_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Keypair used to sign outgoing Responses going to the Service Provider.'),
          ),
        ),
        encryption_kp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            ),
          ),
        ),
        encryption_algorithm: v.optional(
          v.pipe(
            EncryptionAlgorithmEnumSchema,
            v.description('Block cipher used to encrypt the assertion.'),
          ),
        ),
        sign_assertion: v.optional(v.boolean()),
        sign_logout_request: v.optional(v.boolean()),
        default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
      }),
    )
    .output(WSFederationProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdMetadata: t.procedure
    .input(
      v.object({
        download: v.optional(v.boolean()),
        force_binding: v.optional(
          v.pipe(
            ForceBindingEnumSchema,
            v.description('Optionally force the metadata to only include one binding.'),
          ),
        ),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(SAMLMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdPreviewUser: t.procedure
    .input(
      v.object({
        for_user: v.optional(v.pipe(v.number(), v.integer())),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PropertyMappingPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersWsfedIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
