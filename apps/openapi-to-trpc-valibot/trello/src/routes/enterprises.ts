import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.string(), 'all'),
        members: v.optional(v.string(), 'none'),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        member_filter: v.optional(v.string(), 'none'),
        member_sort: v.optional(v.string()),
        member_sortBy: v.optional(v.string(), 'none'),
        member_sortOrder: v.optional(v.string(), 'id'),
        member_startIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        member_count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        organizations: v.optional(v.string(), 'none'),
        organization_fields: v.optional(v.string(), 'none'),
        organization_paid_accounts: v.optional(v.boolean(), false),
        organization_memberships: v.optional(v.string(), 'none'),
      }),
    )
    .output(EnterpriseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdAuditlog: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(EnterpriseAuditLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdAdmins: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.string(), 'fullName, userName') }))
    .output(EnterpriseAdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdSignupUrl: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        authenticate: v.optional(v.boolean(), false),
        confirmationAccepted: v.optional(v.boolean(), false),
        returnUrl: v.optional(v.nullable(v.pipe(v.string(), v.url())), null),
        tosAccepted: v.optional(v.boolean(), false),
      }),
    )
    .output(v.partial(v.object({ signupUrl: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembersQuery: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        licensed: v.optional(v.boolean(), false),
        deactivated: v.optional(v.boolean(), false),
        collaborator: v.optional(v.boolean(), false),
        managed: v.optional(v.boolean()),
        admin: v.optional(v.boolean(), false),
        activeSince: v.optional(v.string(), 'none'),
        inactiveSince: v.optional(v.string(), 'none'),
        search: v.optional(v.string(), 'none'),
        cursor: v.optional(v.string(), 'none'),
      }),
    )
    .output(v.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembers: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        filter: v.optional(v.nullable(v.string())),
        sort: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(
          v.nullable(v.picklist(['ascending', 'descending', 'asc', 'desc'])),
          null,
        ),
        startIndex: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(9999),
          ),
        ),
        count: v.optional(v.string(), 'none'),
        organization_fields: v.optional(v.string(), 'displayName'),
        board_fields: v.optional(v.string(), 'name'),
      }),
    )
    .output(v.array(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembersIdMember: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        organization_fields: v.optional(v.string(), 'displayName'),
        board_fields: v.optional(v.string(), 'name'),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdTransferrableOrganizationIdOrganization: t.procedure
    .input(v.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }))
    .output(TransferrableOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdTransferrableBulkIdOrganizations: t.procedure
    .input(
      v.object({ id: TrelloIDSchema, idOrganizations: v.array(v.union([OrganizationSchema])) }),
    )
    .output(v.array(v.union([TransferrableOrganizationSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdEnterpriseJoinRequestBulk: t.procedure
    .input(
      v.object({ id: TrelloIDSchema, idOrganizations: v.array(v.union([OrganizationSchema])) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdClaimableOrganizations: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        limit: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        activeSince: v.optional(v.string()),
        inactiveSince: v.optional(v.string()),
      }),
    )
    .output(ClaimableOrganizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdPendingOrganizations: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        activeSince: v.optional(v.string()),
        inactiveSince: v.optional(v.string()),
      }),
    )
    .output(v.array(PendingOrganizationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterprisesIdTokens: t.procedure
    .input(v.object({ id: v.string(), expiration: v.optional(v.string(), 'none') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdOrganizations: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(OrganizationFieldsSchema, 'all'),
        filter: v.optional(v.string(), 'all'),
        startIndex: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(9999),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
      }),
    )
    .output(v.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdOrganizations: t.procedure
    .input(v.object({ id: TrelloIDSchema, idOrganization: v.string() }))
    .output(v.array(v.union([OrganizationSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdMembersIdMemberLicensed: t.procedure
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema, value: v.boolean() }))
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdMembersIdMemberDeactivated: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        value: v.boolean(),
        fields: v.optional(MemberFieldsSchema, 'avatarHash, fullName, initials, username'),
        organization_fields: v.optional(OrganizationFieldsSchema, 'displayName'),
        board_fields: v.optional(BoardFieldsSchema, 'name'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdAdminsIdMember: t.procedure
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnterprisesIdAdminsIdMember: t.procedure
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnterprisesIdOrganizationsIdOrg: t.procedure
    .input(v.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdOrganizationsBulkIdOrganizations: t.procedure
    .input(
      v.object({ id: TrelloIDSchema, idOrganizations: v.array(v.union([OrganizationSchema])) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
