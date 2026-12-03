import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OrganisationIdSchema,
  OrganisationSchema,
  ServerIdSchema,
  SharingGroupIdSchema,
  SharingGroupListItemSchema,
  SharingGroupNoIdSchema,
  SharingGroupOrganisationSchema,
  SharingGroupSchema,
  SharingGroupServerIdSchema,
  SharingGroupServerSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const sharingGroupsRouter = t.router({
  postSharingGroupsAdd: t.procedure
    .input(SharingGroupNoIdSchema)
    .output(
      z.object({
        SharingGroup: SharingGroupSchema.exactOptional(),
        Organisation: OrganisationSchema.exactOptional(),
        SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
        SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
        editable: z.boolean().exactOptional(),
        deletable: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsEditSharingGroupId: t.procedure
    .input(
      z.object({
        sharingGroupId: z.xor([SharingGroupIdSchema, UUIDSchema]),
        body: SharingGroupSchema,
      }),
    )
    .output(
      z.object({
        SharingGroup: SharingGroupSchema.exactOptional(),
        Organisation: OrganisationSchema.exactOptional(),
        SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
        SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
        editable: z.boolean().exactOptional(),
        deletable: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharingGroupsDeleteSharingGroupId: t.procedure
    .input(z.object({ sharingGroupId: z.xor([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['SharingGroup deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['SharingGroup deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/delete/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroups: t.procedure
    .output(z.object({ response: z.array(SharingGroupListItemSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupsViewSharingGroupId: t.procedure
    .input(z.object({ sharingGroupId: z.xor([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        SharingGroup: SharingGroupSchema.exactOptional(),
        Organisation: OrganisationSchema.exactOptional(),
        SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
        SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
        editable: z.boolean().exactOptional(),
        deletable: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsAddOrgSharingGroupIdOrganisationId: t.procedure
    .input(
      z.object({
        sharingGroupId: z.xor([SharingGroupIdSchema, UUIDSchema]),
        organisationId: z.xor([OrganisationIdSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Organisation added to the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Organisation added to the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/addOrg'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsRemoveOrgSharingGroupIdOrganisationId: t.procedure
    .input(
      z.object({
        sharingGroupId: z.xor([SharingGroupIdSchema, UUIDSchema]),
        organisationId: z.xor([OrganisationIdSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Organisation removed from the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Organisation removed from the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/removeOrg'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsAddServerSharingGroupIdServerId: t.procedure
    .input(
      z.object({
        sharingGroupId: z.xor([SharingGroupIdSchema, UUIDSchema]),
        serverId: z.xor([ServerIdSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server added to the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server added to the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/addServer'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsRemoveServerSharingGroupServerIdServerId: t.procedure
    .input(
      z.object({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: z.xor([ServerIdSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server removed from the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server removed from the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/removeServer'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
