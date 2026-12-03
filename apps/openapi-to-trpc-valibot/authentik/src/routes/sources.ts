import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          managed: v.string(),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          search: v.string(),
          slug: v.string(),
        }),
      ),
    )
    .output(PaginatedSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllSlug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesAllSlug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllSlugUsedBy: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllTypes: t.procedure.output(v.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSourcesAllUserSettings: t.procedure.output(v.array(UserSettingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSourcesGroupConnectionsAll: t.procedure
    .input(
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
    )
    .output(PaginatedGroupSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsAllId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GroupSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsAllId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(GroupSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsAllId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsAllId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(GroupSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsAllIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberos: t.procedure
    .input(
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GroupKerberosSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsKerberosId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(GroupKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsKerberosId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsKerberosId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(GroupKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberosIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdap: t.procedure
    .input(
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GroupLDAPSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsLdapId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(GroupLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsLdapId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsLdapId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(GroupLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdapIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauth: t.procedure
    .input(
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GroupOAuthSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsOauthId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(GroupOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsOauthId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsOauthId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(GroupOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauthIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlex: t.procedure
    .input(
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GroupPlexSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsPlexId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(GroupPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsPlexId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsPlexId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(GroupPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlexIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSaml: t.procedure
    .input(
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GroupSAMLSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsSamlId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(GroupSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsSamlId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsSamlId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(GroupSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSamlIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegram: t.procedure
    .input(
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GroupTelegramSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsTelegramId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(GroupTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsTelegramId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsTelegramId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(GroupTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegramIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberos: t.procedure
    .input(
      v.partial(
        v.object({
          enabled: v.boolean(),
          kadmin_type: v.pipe(KadminTypeEnumSchema, v.description('KAdmin server type\n\n')),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          password_login_update_internal_password: v.boolean(),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          realm: v.string(),
          search: v.string(),
          slug: v.string(),
          spnego_server_name: v.string(),
          sync_principal: v.string(),
          sync_users: v.boolean(),
          sync_users_password: v.boolean(),
        }),
      ),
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
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(KerberosSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesKerberosSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("Source's display Name."),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        group_matching_mode: v.optional(
          v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.',
            ),
          ),
        ),
        realm: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kerberos realm')),
        krb5_conf: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom krb5.conf to use. Uses the system one by default'),
          ),
        ),
        kadmin_type: v.optional(v.pipe(KadminTypeEnumSchema, v.description('KAdmin server type'))),
        sync_users: v.optional(
          v.pipe(v.boolean(), v.description('Sync users from Kerberos into authentik')),
        ),
        sync_users_password: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When a user changes their password, sync it back to Kerberos'),
          ),
        ),
        sync_principal: v.optional(
          v.pipe(v.string(), v.description('Principal to authenticate to kadmin for sync.')),
        ),
        sync_password: v.optional(
          v.pipe(
            v.string(),
            v.description('Password to authenticate to kadmin for sync'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        sync_keytab: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        sync_ccache: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        spnego_server_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
            ),
          ),
        ),
        spnego_keytab: v.optional(
          v.pipe(
            v.string(),
            v.description('SPNEGO keytab base64-encoded or path to keytab in the form FILE:path'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        spnego_ccache: v.optional(
          v.pipe(
            v.string(),
            v.description('Credential cache to use for SPNEGO in form type:residual'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        password_login_update_internal_password: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
            ),
          ),
        ),
        sync_outgoing_trigger_mode: v.optional(
          v.pipe(
            SyncOutgoingTriggerModeEnumSchema,
            v.description('When to trigger sync for outgoing providers'),
          ),
        ),
      }),
    )
    .output(KerberosSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesKerberosSlug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesKerberosSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        group_matching_mode: v.optional(
          v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.',
            ),
          ),
        ),
        realm: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kerberos realm')),
        ),
        krb5_conf: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom krb5.conf to use. Uses the system one by default'),
          ),
        ),
        kadmin_type: v.optional(v.pipe(KadminTypeEnumSchema, v.description('KAdmin server type'))),
        sync_users: v.optional(
          v.pipe(v.boolean(), v.description('Sync users from Kerberos into authentik')),
        ),
        sync_users_password: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When a user changes their password, sync it back to Kerberos'),
          ),
        ),
        sync_principal: v.optional(
          v.pipe(v.string(), v.description('Principal to authenticate to kadmin for sync.')),
        ),
        sync_password: v.optional(
          v.pipe(
            v.string(),
            v.description('Password to authenticate to kadmin for sync'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        sync_keytab: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        sync_ccache: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        spnego_server_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
            ),
          ),
        ),
        spnego_keytab: v.optional(
          v.pipe(
            v.string(),
            v.description('SPNEGO keytab base64-encoded or path to keytab in the form FILE:path'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        spnego_ccache: v.optional(
          v.pipe(
            v.string(),
            v.description('Credential cache to use for SPNEGO in form type:residual'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        password_login_update_internal_password: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
            ),
          ),
        ),
        sync_outgoing_trigger_mode: v.optional(
          v.pipe(
            SyncOutgoingTriggerModeEnumSchema,
            v.description('When to trigger sync for outgoing providers'),
          ),
        ),
      }),
    )
    .output(KerberosSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlugSyncStatus: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlugUsedBy: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdap: t.procedure
    .input(
      v.partial(
        v.object({
          additional_group_dn: v.string(),
          additional_user_dn: v.string(),
          base_dn: v.string(),
          bind_cn: v.string(),
          client_certificate: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          delete_not_found_objects: v.boolean(),
          enabled: v.boolean(),
          group_membership_field: v.string(),
          group_object_filter: v.string(),
          group_property_mappings: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          lookup_groups_from_user: v.boolean(),
          name: v.string(),
          object_uniqueness_field: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          password_login_update_internal_password: v.boolean(),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          peer_certificate: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          search: v.string(),
          server_uri: v.string(),
          service_bind_method: v.pipe(
            ServiceBindMethodEnumSchema,
            v.description('Authentication method used for LDAP synchronization and writeback.\n\n'),
          ),
          slug: v.string(),
          sni: v.boolean(),
          start_tls: v.boolean(),
          sync_group_hierarchy: v.boolean(),
          sync_groups: v.boolean(),
          sync_parent_group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          sync_users: v.boolean(),
          sync_users_password: v.boolean(),
          user_membership_attribute: v.string(),
          user_object_filter: v.string(),
          user_property_mappings: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        }),
      ),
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
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(LDAPSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesLdapSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("Source's display Name."),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        server_uri: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
        peer_certificate: v.optional(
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
              "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
            ),
          ),
        ),
        client_certificate: v.optional(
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
              "Client certificate to authenticate against the LDAP Server's Certificate.",
            ),
          ),
        ),
        bind_cn: v.optional(v.string()),
        bind_password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
        service_bind_method: v.optional(
          v.pipe(
            ServiceBindMethodEnumSchema,
            v.description('Authentication method used for LDAP synchronization and writeback.'),
          ),
        ),
        start_tls: v.optional(v.boolean()),
        sni: v.optional(v.boolean()),
        base_dn: v.pipe(v.string(), v.minCodePoints(1)),
        additional_user_dn: v.optional(
          v.pipe(v.string(), v.description('Prepended to Base DN for User-queries.')),
        ),
        additional_group_dn: v.optional(
          v.pipe(v.string(), v.description('Prepended to Base DN for Group-queries.')),
        ),
        user_object_filter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Consider Objects matching this filter to be Users.'),
          ),
        ),
        group_object_filter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Consider Objects matching this filter to be Groups.'),
          ),
        ),
        group_membership_field: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Field which contains members of a group.'),
          ),
        ),
        user_membership_attribute: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Attribute which matches the value of `group_membership_field`.'),
          ),
        ),
        object_uniqueness_field: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Field which contains a unique Identifier.'),
          ),
        ),
        password_login_update_internal_password: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Update internal authentik password when login succeeds with LDAP'),
          ),
        ),
        sync_users: v.optional(v.boolean()),
        sync_users_password: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
            ),
          ),
        ),
        sync_groups: v.optional(v.boolean()),
        sync_parent_group: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        lookup_groups_from_user: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
            ),
          ),
        ),
        delete_not_found_objects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
            ),
          ),
        ),
        sync_outgoing_trigger_mode: v.optional(
          v.pipe(
            SyncOutgoingTriggerModeEnumSchema,
            v.description('When to trigger sync for outgoing providers'),
          ),
        ),
        sync_group_hierarchy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Sync group parentage/hierarchy from LDAP directories.'),
          ),
        ),
      }),
    )
    .output(LDAPSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesLdapSlug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesLdapSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        server_uri: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
        peer_certificate: v.optional(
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
              "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
            ),
          ),
        ),
        client_certificate: v.optional(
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
              "Client certificate to authenticate against the LDAP Server's Certificate.",
            ),
          ),
        ),
        bind_cn: v.optional(v.string()),
        bind_password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
        service_bind_method: v.optional(
          v.pipe(
            ServiceBindMethodEnumSchema,
            v.description('Authentication method used for LDAP synchronization and writeback.'),
          ),
        ),
        start_tls: v.optional(v.boolean()),
        sni: v.optional(v.boolean()),
        base_dn: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        additional_user_dn: v.optional(
          v.pipe(v.string(), v.description('Prepended to Base DN for User-queries.')),
        ),
        additional_group_dn: v.optional(
          v.pipe(v.string(), v.description('Prepended to Base DN for Group-queries.')),
        ),
        user_object_filter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Consider Objects matching this filter to be Users.'),
          ),
        ),
        group_object_filter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Consider Objects matching this filter to be Groups.'),
          ),
        ),
        group_membership_field: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Field which contains members of a group.'),
          ),
        ),
        user_membership_attribute: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Attribute which matches the value of `group_membership_field`.'),
          ),
        ),
        object_uniqueness_field: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Field which contains a unique Identifier.'),
          ),
        ),
        password_login_update_internal_password: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Update internal authentik password when login succeeds with LDAP'),
          ),
        ),
        sync_users: v.optional(v.boolean()),
        sync_users_password: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
            ),
          ),
        ),
        sync_groups: v.optional(v.boolean()),
        sync_parent_group: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        lookup_groups_from_user: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
            ),
          ),
        ),
        delete_not_found_objects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
            ),
          ),
        ),
        sync_outgoing_trigger_mode: v.optional(
          v.pipe(
            SyncOutgoingTriggerModeEnumSchema,
            v.description('When to trigger sync for outgoing providers'),
          ),
        ),
        sync_group_hierarchy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Sync group parentage/hierarchy from LDAP directories.'),
          ),
        ),
      }),
    )
    .output(LDAPSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugDebug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(LDAPDebugSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugSyncStatus: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(SyncStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugUsedBy: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauth: t.procedure
    .input(
      v.partial(
        v.object({
          access_token_url: v.string(),
          additional_scopes: v.string(),
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          authorization_url: v.string(),
          consumer_key: v.string(),
          enabled: v.boolean(),
          enrollment_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group_matching_mode: v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.\n\n',
            ),
          ),
          has_jwks: v.boolean(),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          profile_url: v.string(),
          provider_type: v.string(),
          request_token_url: v.string(),
          search: v.string(),
          slug: v.string(),
          user_matching_mode: v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            ),
          ),
        }),
      ),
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
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(OAuthSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesOauthSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("Source's display Name."),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        group_matching_mode: v.optional(
          v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.',
            ),
          ),
        ),
        provider_type: ProviderTypeEnumSchema,
        request_token_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'URL used to request the initial token. This URL is only required for OAuth 1.',
            ),
          ),
        ),
        authorization_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('URL the user is redirect to to conest the flow.'),
          ),
        ),
        access_token_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('URL used by authentik to retrieve tokens.'),
          ),
        ),
        profile_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('URL used by authentik to get user information.'),
          ),
        ),
        pkce: v.optional(PKCEMethodEnumSchema),
        consumer_key: v.pipe(v.string(), v.minCodePoints(1)),
        consumer_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
        additional_scopes: v.optional(v.string()),
        oidc_well_known_url: v.optional(v.string()),
        oidc_jwks_url: v.optional(v.string()),
        oidc_jwks: v.optional(v.record(v.string(), v.any())),
        authorization_code_auth_method: v.optional(
          v.pipe(
            AuthorizationCodeAuthMethodEnumSchema,
            v.description(
              'How to perform authentication during an authorization_code token request flow',
            ),
          ),
        ),
      }),
    )
    .output(OAuthSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesOauthSlug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesOauthSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        group_matching_mode: v.optional(
          v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.',
            ),
          ),
        ),
        provider_type: v.optional(ProviderTypeEnumSchema),
        request_token_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'URL used to request the initial token. This URL is only required for OAuth 1.',
            ),
          ),
        ),
        authorization_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('URL the user is redirect to to conest the flow.'),
          ),
        ),
        access_token_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('URL used by authentik to retrieve tokens.'),
          ),
        ),
        profile_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('URL used by authentik to get user information.'),
          ),
        ),
        pkce: v.optional(PKCEMethodEnumSchema),
        consumer_key: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        consumer_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
        additional_scopes: v.optional(v.string()),
        oidc_well_known_url: v.optional(v.string()),
        oidc_jwks_url: v.optional(v.string()),
        oidc_jwks: v.optional(v.record(v.string(), v.any())),
        authorization_code_auth_method: v.optional(
          v.pipe(
            AuthorizationCodeAuthMethodEnumSchema,
            v.description(
              'How to perform authentication during an authorization_code token request flow',
            ),
          ),
        ),
      }),
    )
    .output(OAuthSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSlugUsedBy: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSourceTypes: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(v.array(SourceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlex: t.procedure
    .input(
      v.partial(
        v.object({
          allow_friends: v.boolean(),
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          client_id: v.string(),
          enabled: v.boolean(),
          enrollment_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group_matching_mode: v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.\n\n',
            ),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          search: v.string(),
          slug: v.string(),
          user_matching_mode: v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            ),
          ),
        }),
      ),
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
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(PlexSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesPlexSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("Source's display Name."),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        group_matching_mode: v.optional(
          v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.',
            ),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Client identifier used to talk to Plex.'),
          ),
        ),
        allowed_servers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(1))),
            v.description(
              'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
            ),
          ),
        ),
        allow_friends: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Allow friends to authenticate, even if you don't share a server."),
          ),
        ),
        plex_token: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Plex token used to check friends'),
        ),
      }),
    )
    .output(PlexSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesPlexSlug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesPlexSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        group_matching_mode: v.optional(
          v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.',
            ),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Client identifier used to talk to Plex.'),
          ),
        ),
        allowed_servers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(1))),
            v.description(
              'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
            ),
          ),
        ),
        allow_friends: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Allow friends to authenticate, even if you don't share a server."),
          ),
        ),
        plex_token: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Plex token used to check friends'),
          ),
        ),
      }),
    )
    .output(PlexSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlexSlugUsedBy: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlexRedeemToken: t.procedure
    .input(
      v.object({
        slug: v.optional(v.string()),
        plex_token: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(RedirectChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlexRedeemTokenAuthenticated: t.procedure
    .input(
      v.object({
        slug: v.optional(v.string()),
        plex_token: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSaml: t.procedure
    .input(
      v.partial(
        v.object({
          allow_idp_initiated: v.boolean(),
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          binding_type: BindingTypeEnumSchema,
          digest_algorithm: DigestAlgorithmEnumSchema,
          enabled: v.boolean(),
          enrollment_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          force_authn: v.boolean(),
          issuer_override: v.string(),
          managed: v.string(),
          name: v.string(),
          name_id_policy: v.pipe(
            SAMLNameIDPolicyEnumSchema,
            v.description(
              'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          pre_authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          search: v.string(),
          signature_algorithm: SignatureAlgorithmEnumSchema,
          signed_assertion: v.boolean(),
          signed_response: v.boolean(),
          signing_kp: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          slo_url: v.string(),
          slug: v.string(),
          sso_url: v.string(),
          temporary_user_delete_after: v.string(),
          user_matching_mode: v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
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
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(SAMLSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesSamlSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("Source's display Name."),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        group_matching_mode: v.optional(
          v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.',
            ),
          ),
        ),
        pre_authentication_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used before authentication.'),
        ),
        issuer_override: v.optional(
          v.pipe(
            v.string(),
            v.description('Also known as Entity ID. Defaults to the Metadata URL.'),
          ),
        ),
        sso_url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1)),
          v.description('URL that the initial Login request is sent to.'),
        ),
        slo_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('Optional URL if your IDP supports Single-Logout.'),
          ),
        ),
        allow_idp_initiated: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
            ),
          ),
        ),
        force_authn: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, the IdP will re-authenticate the user even if a session exists.',
            ),
          ),
        ),
        name_id_policy: v.optional(
          v.pipe(
            SAMLNameIDPolicyEnumSchema,
            v.description(
              'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
            ),
          ),
        ),
        binding_type: v.optional(BindingTypeEnumSchema),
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
            v.description(
              'Keypair used to sign outgoing Responses going to the Identity Provider.',
            ),
          ),
        ),
        digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
        signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
        temporary_user_delete_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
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
        signed_assertion: v.optional(v.boolean()),
        signed_response: v.optional(v.boolean()),
      }),
    )
    .output(SAMLSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesSamlSlug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesSamlSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        group_matching_mode: v.optional(
          v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.',
            ),
          ),
        ),
        pre_authentication_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used before authentication.'),
          ),
        ),
        issuer_override: v.optional(
          v.pipe(
            v.string(),
            v.description('Also known as Entity ID. Defaults to the Metadata URL.'),
          ),
        ),
        sso_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url(), v.minCodePoints(1)),
            v.description('URL that the initial Login request is sent to.'),
          ),
        ),
        slo_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('Optional URL if your IDP supports Single-Logout.'),
          ),
        ),
        allow_idp_initiated: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
            ),
          ),
        ),
        force_authn: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, the IdP will re-authenticate the user even if a session exists.',
            ),
          ),
        ),
        name_id_policy: v.optional(
          v.pipe(
            SAMLNameIDPolicyEnumSchema,
            v.description(
              'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
            ),
          ),
        ),
        binding_type: v.optional(BindingTypeEnumSchema),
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
            v.description(
              'Keypair used to sign outgoing Responses going to the Identity Provider.',
            ),
          ),
        ),
        digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
        signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
        temporary_user_delete_after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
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
        signed_assertion: v.optional(v.boolean()),
        signed_response: v.optional(v.boolean()),
      }),
    )
    .output(SAMLSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlugMetadata: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(SAMLMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlugUsedBy: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScim: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          search: v.string(),
          slug: v.string(),
        }),
      ),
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
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(SCIMSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("Source's display Name."),
        ),
        enabled: v.optional(v.boolean()),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(SCIMSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimSlug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesScimSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
        ),
        enabled: v.optional(v.boolean()),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(SCIMSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimSlugUsedBy: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroups: t.procedure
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
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(SCIMSourceGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimGroupsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        external_id: v.pipe(v.string(), v.minCodePoints(1)),
        group: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        attributes: v.optional(v.record(v.string(), v.any())),
      }),
    )
    .output(SCIMSourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimGroupsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesScimGroupsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        external_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        group: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        attributes: v.optional(v.record(v.string(), v.any())),
      }),
    )
    .output(SCIMSourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroupsIdUsedBy: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsers: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
          user__id: v.pipe(v.number(), v.integer()),
          user__username: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(SCIMSourceUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimUsersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        external_id: v.pipe(v.string(), v.minCodePoints(1)),
        user: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        attributes: v.optional(v.record(v.string(), v.any())),
      }),
    )
    .output(SCIMSourceUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimUsersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesScimUsersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        external_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        user: v.optional(v.pipe(v.number(), v.integer())),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        attributes: v.optional(v.record(v.string(), v.any())),
      }),
    )
    .output(SCIMSourceUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsersIdUsedBy: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegram: t.procedure
    .input(
      v.partial(
        v.object({
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          bot_username: v.string(),
          enabled: v.boolean(),
          enrollment_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group_matching_mode: v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.\n\n',
            ),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          request_message_access: v.boolean(),
          search: v.string(),
          slug: v.string(),
          user_matching_mode: v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            ),
          ),
        }),
      ),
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
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(TelegramSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesTelegramSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("Source's display Name."),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        bot_username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Telegram bot username'),
        ),
        bot_token: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Telegram bot token'),
          v.metadata({ writeOnly: true }),
        ),
        request_message_access: v.optional(
          v.pipe(v.boolean(), v.description('Request access to send messages from your bot.')),
        ),
        pre_authentication_flow: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used before authentication.'),
        ),
      }),
    )
    .output(TelegramSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesTelegramSlug: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesTelegramSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
        ),
        enabled: v.optional(v.boolean()),
        promoted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            ),
          ),
        ),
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
            v.description('Flow to use when authenticating existing users.'),
          ),
        ),
        enrollment_flow: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Flow to use when enrolling new users.'),
          ),
        ),
        user_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        group_property_mappings: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        user_matching_mode: v.optional(
          v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.',
            ),
          ),
        ),
        user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        icon: v.optional(v.string()),
        bot_username: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Telegram bot username')),
        ),
        bot_token: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Telegram bot token'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        request_message_access: v.optional(
          v.pipe(v.boolean(), v.description('Request access to send messages from your bot.')),
        ),
        pre_authentication_flow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Flow used before authentication.'),
          ),
        ),
      }),
    )
    .output(TelegramSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesTelegramSlugConnectUser: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
        id: v.pipe(v.number(), v.integer()),
        first_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        last_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        username: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        photo_url: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
        auth_date: v.pipe(v.number(), v.integer()),
        hash: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      }),
    )
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegramSlugUsedBy: t.procedure
    .input(
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAll: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedUserSourceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAllId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsAllId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(UserSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsAllId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsAllId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(UserSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAllIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberos: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserKerberosSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsKerberosId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(UserKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsKerberosId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsKerberosId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(UserKerberosSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberosIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdap: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserLDAPSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsLdapId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(UserLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsLdapId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsLdapId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(UserLDAPSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdapIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauth: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserOAuthSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsOauthId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
        access_token: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true }))),
        expires: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(UserOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsOauthId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsOauthId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        access_token: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true }))),
        expires: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(UserOAuthSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauthIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlex: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserPlexSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsPlexId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
        plex_token: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      }),
    )
    .output(UserPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsPlexId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsPlexId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        plex_token: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
        ),
      }),
    )
    .output(UserPlexSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlexIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSaml: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserSAMLSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsSamlId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(UserSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsSamlId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsSamlId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(UserSAMLSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSamlIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegram: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserTelegramSourceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsTelegramId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        identifier: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsTelegramId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsTelegramId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(UserTelegramSourceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegramIdUsedBy: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
