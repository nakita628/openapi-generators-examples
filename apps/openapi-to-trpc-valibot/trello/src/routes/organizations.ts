import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  ExportSchema,
  MemberSchema,
  MembershipsSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PluginDataSchema,
  TagSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  postOrganizations: t.procedure
    .input(
      v.object({
        displayName: v.string(),
        desc: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(3))),
        website: v.optional(v.pipe(v.string(), v.url())),
      }),
    )
    .output(v.union([OrganizationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsId: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        displayName: v.optional(v.string()),
        desc: v.optional(v.string()),
        website: v.optional(v.string()),
        'prefs/associatedDomain': v.optional(v.string()),
        'prefs/externalMembersDisabled': v.optional(v.boolean()),
        'prefs/googleAppsVersion': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        'prefs/boardVisibilityRestrict/org': v.optional(v.string()),
        'prefs/boardVisibilityRestrict/private': v.optional(v.string()),
        'prefs/boardVisibilityRestrict/public': v.optional(v.string()),
        'prefs/orgInviteRestrict': v.optional(v.string()),
        'prefs/permissionLevel': v.optional(v.string()),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsId: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganizationsIdField: t.procedure
    .input(v.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdActions: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(ActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdBoards: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(
          v.picklist(['all', 'open', 'closed', 'members', 'organization', 'public']),
          'all',
        ),
        fields: v.optional(BoardFieldsSchema, 'all'),
      }),
    )
    .output(v.array(v.union([BoardSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdExports: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(ExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdExports: t.procedure
    .input(v.object({ id: TrelloIDSchema, attachments: v.optional(v.boolean(), true) }))
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMembers: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(v.union([MemberSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembers: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        email: v.pipe(v.string(), v.email()),
        fullName: v.pipe(v.string(), v.minCodePoints(1)),
        type: v.optional(v.picklist(['admin', 'normal']), 'normal'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMemberships: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(
          v.picklist(['all', 'active', 'admin', 'deactivated', 'me', 'normal']),
          'all',
        ),
        member: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(v.union([MembershipsSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMembershipsIdMembership: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idMembership: TrelloIDSchema,
        member: v.optional(v.boolean(), false),
      }),
    )
    .output(v.union([MembershipsSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdPluginData: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(v.union([PluginDataSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdTags: t.procedure
    .input(v.object({ id: v.union([v.string(), TrelloIDSchema]) }))
    .output(v.array(v.union([TagSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdTags: t.procedure
    .input(v.object({ id: v.union([v.string(), TrelloIDSchema]) }))
    .output(v.union([TagSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembersIdMember: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idMember: v.union([v.string(), TrelloIDSchema]),
        type: v.picklist(['admin', 'normal']),
      }),
    )
    .output(v.union([MemberSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdMembersIdMember: t.procedure
    .input(
      v.object({
        id: v.union([
          TrelloIDSchema,
          v.pipe(v.string(), v.description('Name of the organization')),
        ]),
        idMember: TrelloIDSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembersIdMemberDeactivated: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idMember: v.union([TrelloIDSchema, v.string()]),
        value: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdLogo: t.procedure
    .input(v.object({ id: TrelloIDSchema, file: v.optional(v.file()) }))
    .output(v.union([OrganizationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdLogo: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteOrganizationsIdMembersIdMemberAll: t.procedure
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdPrefsAssociatedDomain: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdPrefsOrgInviteRestrict: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdTagsIdTag: t.procedure
    .input(v.object({ id: v.string(), idTag: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdNewBillableGuestsIdBoard: t.procedure
    .input(v.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
