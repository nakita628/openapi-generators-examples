import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('all').exactOptional(),
        members: z.string().default('none').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials, username')
          .exactOptional(),
        member_filter: z.string().default('none').exactOptional(),
        member_sort: z.string().exactOptional(),
        member_sortBy: z.string().default('none').exactOptional(),
        member_sortOrder: z.string().default('id').exactOptional(),
        member_startIndex: z.int32().default(1).exactOptional(),
        member_count: z.int32().default(10).exactOptional(),
        organizations: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('none').exactOptional(),
        organization_paid_accounts: z.boolean().default(false).exactOptional(),
        organization_memberships: z.string().default('none').exactOptional(),
      }),
    )
    .output(EnterpriseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdAuditlog: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(EnterpriseAuditLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdAdmins: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('fullName, userName').exactOptional(),
      }),
    )
    .output(EnterpriseAdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdSignupUrl: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        authenticate: z.boolean().default(false).exactOptional(),
        confirmationAccepted: z.boolean().default(false).exactOptional(),
        returnUrl: z.url().nullable().default(null).exactOptional(),
        tosAccepted: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ signupUrl: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembersQuery: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        licensed: z.boolean().default(false).exactOptional(),
        deactivated: z.boolean().default(false).exactOptional(),
        collaborator: z.boolean().default(false).exactOptional(),
        managed: z.boolean().exactOptional(),
        admin: z.boolean().default(false).exactOptional(),
        activeSince: z.string().default('none').exactOptional(),
        inactiveSince: z.string().default('none').exactOptional(),
        search: z.string().default('none').exactOptional(),
        cursor: z.string().default('none').exactOptional(),
      }),
    )
    .output(z.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembers: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
        filter: z.string().nullable().exactOptional(),
        sort: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortOrder: z
          .enum(['ascending', 'descending', 'asc', 'desc'])
          .nullable()
          .default(null)
          .exactOptional(),
        startIndex: z.int32().min(0).max(9999).exactOptional(),
        count: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
      }),
    )
    .output(z.array(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembersIdMember: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdTransferrableOrganizationIdOrganization: t.procedure
    .input(z.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }))
    .output(TransferrableOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdTransferrableBulkIdOrganizations: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, idOrganizations: z.array(z.union([OrganizationSchema])) }),
    )
    .output(z.array(z.union([TransferrableOrganizationSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdEnterpriseJoinRequestBulk: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, idOrganizations: z.array(z.union([OrganizationSchema])) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdClaimableOrganizations: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        activeSince: z.string().exactOptional(),
        inactiveSince: z.string().exactOptional(),
      }),
    )
    .output(ClaimableOrganizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdPendingOrganizations: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        activeSince: z.string().exactOptional(),
        inactiveSince: z.string().exactOptional(),
      }),
    )
    .output(z.array(PendingOrganizationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterprisesIdTokens: t.procedure
    .input(z.object({ id: z.string(), expiration: z.string().default('none').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdOrganizations: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        startIndex: z.int32().min(1).max(9999).exactOptional(),
        count: z.int32().min(0).max(100).exactOptional(),
      }),
    )
    .output(z.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdOrganizations: t.procedure
    .input(z.object({ id: TrelloIDSchema, idOrganization: z.string() }))
    .output(z.array(z.union([OrganizationSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdMembersIdMemberLicensed: t.procedure
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema, value: z.boolean() }))
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdMembersIdMemberDeactivated: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        value: z.boolean(),
        fields: MemberFieldsSchema.default(
          'avatarHash, fullName, initials, username',
        ).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
        board_fields: BoardFieldsSchema.default('name').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdAdminsIdMember: t.procedure
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnterprisesIdAdminsIdMember: t.procedure
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnterprisesIdOrganizationsIdOrg: t.procedure
    .input(z.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdOrganizationsBulkIdOrganizations: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, idOrganizations: z.array(z.union([OrganizationSchema])) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
