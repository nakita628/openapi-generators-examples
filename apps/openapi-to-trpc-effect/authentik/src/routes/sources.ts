import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesAllSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TypeCreateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesAllUserSettings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSettingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGroupSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsAllId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(GroupSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsAllId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsAllId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsAllId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsAllIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGroupKerberosSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsKerberos: t.procedure
    .input(Schema.toStandardSchemaV1(GroupKerberosSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupKerberosSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberosId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(GroupKerberosSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsKerberosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupKerberosSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsKerberosId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsKerberosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupKerberosSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsKerberosIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGroupLDAPSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsLdap: t.procedure
    .input(Schema.toStandardSchemaV1(GroupLDAPSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupLDAPSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdapId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(GroupLDAPSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsLdapId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupLDAPSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsLdapId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsLdapId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupLDAPSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsLdapIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGroupOAuthSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsOauth: t.procedure
    .input(Schema.toStandardSchemaV1(GroupOAuthSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupOAuthSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(GroupOAuthSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsOauthId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupOAuthSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsOauthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsOauthId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupOAuthSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsOauthIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGroupPlexSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsPlex: t.procedure
    .input(Schema.toStandardSchemaV1(GroupPlexSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupPlexSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlexId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(GroupPlexSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsPlexId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupPlexSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsPlexId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsPlexId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupPlexSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsPlexIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSaml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGroupSAMLSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsSaml: t.procedure
    .input(Schema.toStandardSchemaV1(GroupSAMLSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupSAMLSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSamlId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(GroupSAMLSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsSamlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSAMLSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsSamlId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsSamlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSAMLSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsSamlIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegram: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGroupTelegramSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesGroupConnectionsTelegram: t.procedure
    .input(Schema.toStandardSchemaV1(GroupTelegramSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupTelegramSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegramId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(GroupTelegramSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesGroupConnectionsTelegramId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupTelegramSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesGroupConnectionsTelegramId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesGroupConnectionsTelegramId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupTelegramSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesGroupConnectionsTelegramIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          kadmin_type: Schema.optionalKey(
            KadminTypeEnumSchema.annotate({ description: 'KAdmin server type\n\n' }),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          password_login_update_internal_password: Schema.optionalKey(Schema.Boolean),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          realm: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          spnego_server_name: Schema.optionalKey(Schema.String),
          sync_principal: Schema.optionalKey(Schema.String),
          sync_users: Schema.optionalKey(Schema.Boolean),
          sync_users_password: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedKerberosSourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesKerberos: t.procedure
    .input(Schema.toStandardSchemaV1(KerberosSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(KerberosSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KerberosSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesKerberosSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: "Source's display Name." }),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.',
            }),
          ),
          realm: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Kerberos realm' }),
          krb5_conf: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom krb5.conf to use. Uses the system one by default',
            }),
          ),
          kadmin_type: Schema.optionalKey(
            KadminTypeEnumSchema.annotate({ description: 'KAdmin server type' }),
          ),
          sync_users: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Sync users from Kerberos into authentik' }),
          ),
          sync_users_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When a user changes their password, sync it back to Kerberos',
            }),
          ),
          sync_principal: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Principal to authenticate to kadmin for sync.',
            }),
          ),
          sync_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password to authenticate to kadmin for sync',
              writeOnly: true,
            }),
          ),
          sync_keytab: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
              writeOnly: true,
            }),
          ),
          sync_ccache: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
              writeOnly: true,
            }),
          ),
          spnego_server_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
            }),
          ),
          spnego_keytab: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
              writeOnly: true,
            }),
          ),
          spnego_ccache: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Credential cache to use for SPNEGO in form type:residual',
              writeOnly: true,
            }),
          ),
          password_login_update_internal_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
            }),
          ),
          sync_outgoing_trigger_mode: Schema.optionalKey(
            SyncOutgoingTriggerModeEnumSchema.annotate({
              description: 'When to trigger sync for outgoing providers',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KerberosSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesKerberosSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesKerberosSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "Source's display Name." }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.',
            }),
          ),
          realm: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Kerberos realm' }),
          ),
          krb5_conf: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom krb5.conf to use. Uses the system one by default',
            }),
          ),
          kadmin_type: Schema.optionalKey(
            KadminTypeEnumSchema.annotate({ description: 'KAdmin server type' }),
          ),
          sync_users: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Sync users from Kerberos into authentik' }),
          ),
          sync_users_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When a user changes their password, sync it back to Kerberos',
            }),
          ),
          sync_principal: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Principal to authenticate to kadmin for sync.',
            }),
          ),
          sync_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password to authenticate to kadmin for sync',
              writeOnly: true,
            }),
          ),
          sync_keytab: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
              writeOnly: true,
            }),
          ),
          sync_ccache: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
              writeOnly: true,
            }),
          ),
          spnego_server_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
            }),
          ),
          spnego_keytab: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
              writeOnly: true,
            }),
          ),
          spnego_ccache: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Credential cache to use for SPNEGO in form type:residual',
              writeOnly: true,
            }),
          ),
          password_login_update_internal_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
            }),
          ),
          sync_outgoing_trigger_mode: Schema.optionalKey(
            SyncOutgoingTriggerModeEnumSchema.annotate({
              description: 'When to trigger sync for outgoing providers',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KerberosSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlugSyncStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SyncStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesKerberosSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additional_group_dn: Schema.optionalKey(Schema.String),
          additional_user_dn: Schema.optionalKey(Schema.String),
          base_dn: Schema.optionalKey(Schema.String),
          bind_cn: Schema.optionalKey(Schema.String),
          client_certificate: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          delete_not_found_objects: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          group_membership_field: Schema.optionalKey(Schema.String),
          group_object_filter: Schema.optionalKey(Schema.String),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          lookup_groups_from_user: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          object_uniqueness_field: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          password_login_update_internal_password: Schema.optionalKey(Schema.Boolean),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          peer_certificate: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
          server_uri: Schema.optionalKey(Schema.String),
          service_bind_method: Schema.optionalKey(
            ServiceBindMethodEnumSchema.annotate({
              description: 'Authentication method used for LDAP synchronization and writeback.\n\n',
            }),
          ),
          slug: Schema.optionalKey(Schema.String),
          sni: Schema.optionalKey(Schema.Boolean),
          start_tls: Schema.optionalKey(Schema.Boolean),
          sync_group_hierarchy: Schema.optionalKey(Schema.Boolean),
          sync_groups: Schema.optionalKey(Schema.Boolean),
          sync_parent_group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sync_users: Schema.optionalKey(Schema.Boolean),
          sync_users_password: Schema.optionalKey(Schema.Boolean),
          user_membership_attribute: Schema.optionalKey(Schema.String),
          user_object_filter: Schema.optionalKey(Schema.String),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLDAPSourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesLdap: t.procedure
    .input(Schema.toStandardSchemaV1(LDAPSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(LDAPSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LDAPSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesLdapSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: "Source's display Name." }),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          server_uri: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          peer_certificate: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
            }),
          ),
          client_certificate: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Client certificate to authenticate against the LDAP Server's Certificate.",
            }),
          ),
          bind_cn: Schema.optionalKey(Schema.String),
          bind_password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          service_bind_method: Schema.optionalKey(
            ServiceBindMethodEnumSchema.annotate({
              description: 'Authentication method used for LDAP synchronization and writeback.',
            }),
          ),
          start_tls: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.Boolean),
          base_dn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          additional_user_dn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Prepended to Base DN for User-queries.' }),
          ),
          additional_group_dn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Prepended to Base DN for Group-queries.' }),
          ),
          user_object_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Consider Objects matching this filter to be Users.' }),
          ),
          group_object_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Consider Objects matching this filter to be Groups.' }),
          ),
          group_membership_field: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Field which contains members of a group.' }),
          ),
          user_membership_attribute: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Attribute which matches the value of `group_membership_field`.',
            }),
          ),
          object_uniqueness_field: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Field which contains a unique Identifier.' }),
          ),
          password_login_update_internal_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Update internal authentik password when login succeeds with LDAP',
            }),
          ),
          sync_users: Schema.optionalKey(Schema.Boolean),
          sync_users_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
            }),
          ),
          sync_groups: Schema.optionalKey(Schema.Boolean),
          sync_parent_group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          lookup_groups_from_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
            }),
          ),
          delete_not_found_objects: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
            }),
          ),
          sync_outgoing_trigger_mode: Schema.optionalKey(
            SyncOutgoingTriggerModeEnumSchema.annotate({
              description: 'When to trigger sync for outgoing providers',
            }),
          ),
          sync_group_hierarchy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Sync group parentage/hierarchy from LDAP directories.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LDAPSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesLdapSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesLdapSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "Source's display Name." }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          server_uri: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          peer_certificate: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
            }),
          ),
          client_certificate: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Client certificate to authenticate against the LDAP Server's Certificate.",
            }),
          ),
          bind_cn: Schema.optionalKey(Schema.String),
          bind_password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          service_bind_method: Schema.optionalKey(
            ServiceBindMethodEnumSchema.annotate({
              description: 'Authentication method used for LDAP synchronization and writeback.',
            }),
          ),
          start_tls: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.Boolean),
          base_dn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          additional_user_dn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Prepended to Base DN for User-queries.' }),
          ),
          additional_group_dn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Prepended to Base DN for Group-queries.' }),
          ),
          user_object_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Consider Objects matching this filter to be Users.' }),
          ),
          group_object_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Consider Objects matching this filter to be Groups.' }),
          ),
          group_membership_field: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Field which contains members of a group.' }),
          ),
          user_membership_attribute: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Attribute which matches the value of `group_membership_field`.',
            }),
          ),
          object_uniqueness_field: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Field which contains a unique Identifier.' }),
          ),
          password_login_update_internal_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Update internal authentik password when login succeeds with LDAP',
            }),
          ),
          sync_users: Schema.optionalKey(Schema.Boolean),
          sync_users_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
            }),
          ),
          sync_groups: Schema.optionalKey(Schema.Boolean),
          sync_parent_group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          lookup_groups_from_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
            }),
          ),
          delete_not_found_objects: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
            }),
          ),
          sync_outgoing_trigger_mode: Schema.optionalKey(
            SyncOutgoingTriggerModeEnumSchema.annotate({
              description: 'When to trigger sync for outgoing providers',
            }),
          ),
          sync_group_hierarchy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Sync group parentage/hierarchy from LDAP directories.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LDAPSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugDebug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LDAPDebugSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugSyncStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SyncStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesLdapSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token_url: Schema.optionalKey(Schema.String),
          additional_scopes: Schema.optionalKey(Schema.String),
          authentication_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          authorization_url: Schema.optionalKey(Schema.String),
          consumer_key: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          enrollment_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.\n\n',
            }),
          ),
          has_jwks: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          profile_url: Schema.optionalKey(Schema.String),
          provider_type: Schema.optionalKey(Schema.String),
          request_token_url: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedOAuthSourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesOauth: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesOauthSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: "Source's display Name." }),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.',
            }),
          ),
          provider_type: ProviderTypeEnumSchema,
          request_token_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'URL used to request the initial token. This URL is only required for OAuth 1.',
            }),
          ),
          authorization_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL the user is redirect to to conest the flow.',
            }),
          ),
          access_token_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL used by authentik to retrieve tokens.',
            }),
          ),
          profile_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL used by authentik to get user information.',
            }),
          ),
          pkce: Schema.optionalKey(PKCEMethodEnumSchema),
          consumer_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          consumer_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          additional_scopes: Schema.optionalKey(Schema.String),
          oidc_well_known_url: Schema.optionalKey(Schema.String),
          oidc_jwks_url: Schema.optionalKey(Schema.String),
          oidc_jwks: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          authorization_code_auth_method: Schema.optionalKey(
            AuthorizationCodeAuthMethodEnumSchema.annotate({
              description:
                'How to perform authentication during an authorization_code token request flow',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesOauthSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesOauthSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "Source's display Name." }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.',
            }),
          ),
          provider_type: Schema.optionalKey(ProviderTypeEnumSchema),
          request_token_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'URL used to request the initial token. This URL is only required for OAuth 1.',
            }),
          ),
          authorization_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL the user is redirect to to conest the flow.',
            }),
          ),
          access_token_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL used by authentik to retrieve tokens.',
            }),
          ),
          profile_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL used by authentik to get user information.',
            }),
          ),
          pkce: Schema.optionalKey(PKCEMethodEnumSchema),
          consumer_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          consumer_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          additional_scopes: Schema.optionalKey(Schema.String),
          oidc_well_known_url: Schema.optionalKey(Schema.String),
          oidc_jwks_url: Schema.optionalKey(Schema.String),
          oidc_jwks: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          authorization_code_auth_method: Schema.optionalKey(
            AuthorizationCodeAuthMethodEnumSchema.annotate({
              description:
                'How to perform authentication during an authorization_code token request flow',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesOauthSourceTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SourceTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_friends: Schema.optionalKey(Schema.Boolean),
          authentication_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          client_id: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          enrollment_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.\n\n',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPlexSourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlex: t.procedure
    .input(Schema.toStandardSchemaV1(PlexSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(PlexSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlexSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlexSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesPlexSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: "Source's display Name." }),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Client identifier used to talk to Plex.' }),
          ),
          allowed_servers: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
            }),
          ),
          allow_friends: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Allow friends to authenticate, even if you don't share a server.",
            }),
          ),
          plex_token: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Plex token used to check friends' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlexSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesPlexSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesPlexSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "Source's display Name." }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Client identifier used to talk to Plex.' }),
          ),
          allowed_servers: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
            }),
          ),
          allow_friends: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Allow friends to authenticate, even if you don't share a server.",
            }),
          ),
          plex_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Plex token used to check friends' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlexSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesPlexSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlexRedeemToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.optionalKey(Schema.String),
          plex_token: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RedirectChallengeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesPlexRedeemTokenAuthenticated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.optionalKey(Schema.String),
          plex_token: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSaml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_idp_initiated: Schema.optionalKey(Schema.Boolean),
          authentication_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          binding_type: Schema.optionalKey(BindingTypeEnumSchema),
          digest_algorithm: Schema.optionalKey(DigestAlgorithmEnumSchema),
          enabled: Schema.optionalKey(Schema.Boolean),
          enrollment_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          force_authn: Schema.optionalKey(Schema.Boolean),
          issuer_override: Schema.optionalKey(Schema.String),
          managed: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          name_id_policy: Schema.optionalKey(
            SAMLNameIDPolicyEnumSchema.annotate({
              description:
                'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
            }),
          ),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          pre_authentication_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
          signature_algorithm: Schema.optionalKey(SignatureAlgorithmEnumSchema),
          signed_assertion: Schema.optionalKey(Schema.Boolean),
          signed_response: Schema.optionalKey(Schema.Boolean),
          signing_kp: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          slo_url: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          sso_url: Schema.optionalKey(Schema.String),
          temporary_user_delete_after: Schema.optionalKey(Schema.String),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            }),
          ),
          verification_kp: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSAMLSourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesSaml: t.procedure
    .input(Schema.toStandardSchemaV1(SAMLSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(SAMLSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesSamlSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: "Source's display Name." }),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.',
            }),
          ),
          pre_authentication_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used before authentication.',
          }),
          issuer_override: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Also known as Entity ID. Defaults to the Metadata URL.',
            }),
          ),
          sso_url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'URL that the initial Login request is sent to.' }),
          slo_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ description: 'Optional URL if your IDP supports Single-Logout.' }),
          ),
          allow_idp_initiated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
            }),
          ),
          force_authn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, the IdP will re-authenticate the user even if a session exists.',
            }),
          ),
          name_id_policy: Schema.optionalKey(
            SAMLNameIDPolicyEnumSchema.annotate({
              description:
                'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
            }),
          ),
          binding_type: Schema.optionalKey(BindingTypeEnumSchema),
          verification_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
            }),
          ),
          signing_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Keypair used to sign outgoing Responses going to the Identity Provider.',
            }),
          ),
          digest_algorithm: Schema.optionalKey(DigestAlgorithmEnumSchema),
          signature_algorithm: Schema.optionalKey(SignatureAlgorithmEnumSchema),
          temporary_user_delete_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
            }),
          ),
          encryption_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            }),
          ),
          signed_assertion: Schema.optionalKey(Schema.Boolean),
          signed_response: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesSamlSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesSamlSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "Source's display Name." }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.',
            }),
          ),
          pre_authentication_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used before authentication.',
            }),
          ),
          issuer_override: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Also known as Entity ID. Defaults to the Metadata URL.',
            }),
          ),
          sso_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'URL that the initial Login request is sent to.' }),
          ),
          slo_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ description: 'Optional URL if your IDP supports Single-Logout.' }),
          ),
          allow_idp_initiated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
            }),
          ),
          force_authn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, the IdP will re-authenticate the user even if a session exists.',
            }),
          ),
          name_id_policy: Schema.optionalKey(
            SAMLNameIDPolicyEnumSchema.annotate({
              description:
                'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
            }),
          ),
          binding_type: Schema.optionalKey(BindingTypeEnumSchema),
          verification_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
            }),
          ),
          signing_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Keypair used to sign outgoing Responses going to the Identity Provider.',
            }),
          ),
          digest_algorithm: Schema.optionalKey(DigestAlgorithmEnumSchema),
          signature_algorithm: Schema.optionalKey(SignatureAlgorithmEnumSchema),
          temporary_user_delete_after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
            }),
          ),
          encryption_kp: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
            }),
          ),
          signed_assertion: Schema.optionalKey(Schema.Boolean),
          signed_response: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlugMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSamlSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSCIMSourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesScim: t.procedure
    .input(Schema.toStandardSchemaV1(SCIMSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(SCIMSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SCIMSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: "Source's display Name." }),
          enabled: Schema.optionalKey(Schema.Boolean),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SCIMSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesScimSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "Source's display Name." }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SCIMSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group__group_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          group__name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSCIMSourceGroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesScimGroups: t.procedure
    .input(Schema.toStandardSchemaV1(SCIMSourceGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(SCIMSourceGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SCIMSourceGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          external_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          group: Schema.String.check(Schema.isUUID()),
          source: Schema.String.check(Schema.isUUID()),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SCIMSourceGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesScimGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          external_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SCIMSourceGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimGroupsIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
          user__id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          user__username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSCIMSourceUserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesScimUsers: t.procedure
    .input(Schema.toStandardSchemaV1(SCIMSourceUserRequestSchema))
    .output(Schema.toStandardSchemaV1(SCIMSourceUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SCIMSourceUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesScimUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          external_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          user: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SCIMSourceUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesScimUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesScimUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          external_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SCIMSourceUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesScimUsersIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegram: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authentication_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          bot_username: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          enrollment_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          group_matching_mode: Schema.optionalKey(
            GroupMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing group should be used or a new group created.\n\n',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          request_message_access: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTelegramSourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesTelegram: t.procedure
    .input(Schema.toStandardSchemaV1(TelegramSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(TelegramSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegramSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TelegramSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesTelegramSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: "Source's display Name." }),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          bot_username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Telegram bot username' }),
          bot_token: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Telegram bot token', writeOnly: true }),
          request_message_access: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Request access to send messages from your bot.',
            }),
          ),
          pre_authentication_flow: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Flow used before authentication.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TelegramSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesTelegramSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesTelegramSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "Source's display Name." }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          promoted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
            }),
          ),
          authentication_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when authenticating existing users.',
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Flow to use when enrolling new users.',
            }),
          ),
          user_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          group_property_mappings: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          user_matching_mode: Schema.optionalKey(
            UserMatchingModeEnumSchema.annotate({
              description:
                'How the source determines if an existing user should be authenticated or a new user enrolled.',
            }),
          ),
          user_path_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          icon: Schema.optionalKey(Schema.String),
          bot_username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Telegram bot username' }),
          ),
          bot_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Telegram bot token', writeOnly: true }),
          ),
          request_message_access: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Request access to send messages from your bot.',
            }),
          ),
          pre_authentication_flow: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Flow used before authentication.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TelegramSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesTelegramSlugConnectUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
          id: Schema.Number.check(Schema.isInt()),
          first_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          last_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          photo_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          auth_date: Schema.Number.check(Schema.isInt()),
          hash: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserTelegramSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesTelegramSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal source name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAllId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsAllId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsAllId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsAllId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsAllIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserKerberosSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsKerberos: t.procedure
    .input(Schema.toStandardSchemaV1(UserKerberosSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UserKerberosSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberosId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserKerberosSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsKerberosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserKerberosSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsKerberosId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsKerberosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserKerberosSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsKerberosIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserLDAPSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsLdap: t.procedure
    .input(Schema.toStandardSchemaV1(UserLDAPSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UserLDAPSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdapId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserLDAPSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsLdapId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserLDAPSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsLdapId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsLdapId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserLDAPSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsLdapIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserOAuthSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsOauth: t.procedure
    .input(Schema.toStandardSchemaV1(UserOAuthSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UserOAuthSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserOAuthSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsOauthId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          access_token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
          ),
          expires: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserOAuthSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsOauthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsOauthId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          access_token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
          ),
          expires: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserOAuthSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsOauthIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserPlexSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsPlex: t.procedure
    .input(Schema.toStandardSchemaV1(UserPlexSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UserPlexSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlexId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserPlexSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsPlexId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          plex_token: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPlexSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsPlexId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsPlexId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          plex_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ writeOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPlexSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsPlexIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSaml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserSAMLSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsSaml: t.procedure
    .input(Schema.toStandardSchemaV1(UserSAMLSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UserSAMLSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSamlId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserSAMLSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsSamlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSAMLSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsSamlId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsSamlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSAMLSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsSamlIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegram: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source__slug: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserTelegramSourceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourcesUserConnectionsTelegram: t.procedure
    .input(Schema.toStandardSchemaV1(UserTelegramSourceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UserTelegramSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegramId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserTelegramSourceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesUserConnectionsTelegramId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.String.check(Schema.isUUID()),
          identifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserTelegramSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesUserConnectionsTelegramId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesUserConnectionsTelegramId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserTelegramSourceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesUserConnectionsTelegramIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
