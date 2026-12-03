import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BoardFieldsSchema,
  ClaimableOrganizationsSchema,
  EnterpriseAdminSchema,
  EnterpriseAuditLogSchema,
  EnterpriseSchema,
  MemberFieldsSchema,
  MemberSchema,
  MembershipSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PendingOrganizationsSchema,
  TransferrableOrganizationSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const enterprisesRouter = t.router({
  getEnterprisesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          members: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash, fullName, initials, username')),
          ),
          member_filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          member_sort: Schema.optionalKey(Schema.String),
          member_sortBy: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          member_sortOrder: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id'))),
          member_startIndex: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          member_count: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          organizations: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          organization_paid_accounts: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          organization_memberships: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnterpriseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdAuditlog: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EnterpriseAuditLogSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdAdmins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullName, userName')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnterpriseAdminSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdSignupUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          authenticate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          confirmationAccepted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          returnUrl: Schema.NullOr(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
          tosAccepted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ signupUrl: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembersQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          licensed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          deactivated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          collaborator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          managed: Schema.optionalKey(Schema.Boolean),
          admin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          activeSince: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          inactiveSince: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          cursor: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash, fullName, initials, username')),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sort: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          sortOrder: Schema.NullOr(
            Schema.Literals(['ascending', 'descending', 'asc', 'desc']),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
          startIndex: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9999),
            ),
          ),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('displayName')),
          ),
          board_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idMember: TrelloIDSchema,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash, fullName, initials, username')),
          ),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('displayName')),
          ),
          board_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdTransferrableOrganizationIdOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferrableOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdTransferrableBulkIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idOrganizations: Schema.Array(Schema.Union([OrganizationSchema])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(Schema.Union([TransferrableOrganizationSchema]))),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdEnterpriseJoinRequestBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idOrganizations: Schema.Array(Schema.Union([OrganizationSchema])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdClaimableOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          activeSince: Schema.optionalKey(Schema.String),
          inactiveSince: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimableOrganizationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdPendingOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          activeSince: Schema.optionalKey(Schema.String),
          inactiveSince: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PendingOrganizationsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterprisesIdTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expiration: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          startIndex: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(9999),
            ),
          ),
          count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idOrganization: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([OrganizationSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdMembersIdMemberLicensed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema, value: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdMembersIdMemberDeactivated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idMember: TrelloIDSchema,
          value: Schema.Boolean,
          fields: MemberFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash, fullName, initials, username')),
          ),
          organization_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('displayName')),
          ),
          board_fields: BoardFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdAdminsIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnterprisesIdAdminsIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnterprisesIdOrganizationsIdOrg: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idOrg: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdOrganizationsBulkIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idOrganizations: Schema.Array(Schema.Union([OrganizationSchema])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
