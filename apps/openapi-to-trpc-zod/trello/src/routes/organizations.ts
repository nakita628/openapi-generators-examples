import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        displayName: z.string(),
        desc: z.string().exactOptional(),
        name: z.string().min(3).exactOptional(),
        website: z.url().exactOptional(),
      }),
    )
    .output(z.xor([OrganizationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsId: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        displayName: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        website: z.string().exactOptional(),
        'prefs/associatedDomain': z.string().exactOptional(),
        'prefs/externalMembersDisabled': z.boolean().exactOptional(),
        'prefs/googleAppsVersion': z.int32().exactOptional(),
        'prefs/boardVisibilityRestrict/org': z.string().exactOptional(),
        'prefs/boardVisibilityRestrict/private': z.string().exactOptional(),
        'prefs/boardVisibilityRestrict/public': z.string().exactOptional(),
        'prefs/orgInviteRestrict': z.string().exactOptional(),
        'prefs/permissionLevel': z.string().exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsId: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganizationsIdField: t.procedure
    .input(z.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdActions: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(ActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdBoards: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'open', 'closed', 'members', 'organization', 'public'])
          .default('all')
          .exactOptional(),
        fields: BoardFieldsSchema.default('all').exactOptional(),
      }),
    )
    .output(z.array(z.xor([BoardSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdExports: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(ExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdExports: t.procedure
    .input(z.object({ id: TrelloIDSchema, attachments: z.boolean().default(true).exactOptional() }))
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMembers: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(z.xor([MemberSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembers: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        email: z.email(),
        fullName: z.string().min(1),
        type: z.enum(['admin', 'normal']).default('normal').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMemberships: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'active', 'admin', 'deactivated', 'me', 'normal'])
          .default('all')
          .exactOptional(),
        member: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.xor([MembershipsSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMembershipsIdMembership: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idMembership: TrelloIDSchema,
        member: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.xor([MembershipsSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdPluginData: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(z.xor([PluginDataSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdTags: t.procedure
    .input(z.object({ id: z.xor([z.string(), TrelloIDSchema]) }))
    .output(z.array(z.xor([TagSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdTags: t.procedure
    .input(z.object({ id: z.xor([z.string(), TrelloIDSchema]) }))
    .output(z.xor([TagSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembersIdMember: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idMember: z.xor([z.string(), TrelloIDSchema]),
        type: z.enum(['admin', 'normal']),
      }),
    )
    .output(z.xor([MemberSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdMembersIdMember: t.procedure
    .input(
      z.object({
        id: z.xor([TrelloIDSchema, z.string().meta({ description: 'Name of the organization' })]),
        idMember: TrelloIDSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembersIdMemberDeactivated: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idMember: z.xor([TrelloIDSchema, z.string()]),
        value: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdLogo: t.procedure
    .input(z.object({ id: TrelloIDSchema, file: z.file().exactOptional() }))
    .output(z.xor([OrganizationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdLogo: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteOrganizationsIdMembersIdMemberAll: t.procedure
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdPrefsAssociatedDomain: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdPrefsOrgInviteRestrict: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdTagsIdTag: t.procedure
    .input(z.object({ id: z.string(), idTag: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdNewBillableGuestsIdBoard: t.procedure
    .input(z.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
