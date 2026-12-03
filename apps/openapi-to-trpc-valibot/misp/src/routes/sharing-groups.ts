import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          SharingGroup: SharingGroupSchema,
          Organisation: OrganisationSchema,
          SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
          SharingGroupServer: v.array(SharingGroupServerSchema),
          editable: v.boolean(),
          deletable: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsEditSharingGroupId: t.procedure
    .input(
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        body: SharingGroupSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          SharingGroup: SharingGroupSchema,
          Organisation: OrganisationSchema,
          SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
          SharingGroupServer: v.array(SharingGroupServerSchema),
          editable: v.boolean(),
          deletable: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharingGroupsDeleteSharingGroupId: t.procedure
    .input(v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/delete/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroups: t.procedure
    .output(v.partial(v.object({ response: v.array(SharingGroupListItemSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupsViewSharingGroupId: t.procedure
    .input(v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          SharingGroup: SharingGroupSchema,
          Organisation: OrganisationSchema,
          SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
          SharingGroupServer: v.array(SharingGroupServerSchema),
          editable: v.boolean(),
          deletable: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsAddOrgSharingGroupIdOrganisationId: t.procedure
    .input(
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation added to the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation added to the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addOrg'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsRemoveOrgSharingGroupIdOrganisationId: t.procedure
    .input(
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeOrg'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsAddServerSharingGroupIdServerId: t.procedure
    .input(
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        serverId: v.union([ServerIdSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server added to the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server added to the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addServer'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsRemoveServerSharingGroupServerIdServerId: t.procedure
    .input(
      v.object({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: v.union([ServerIdSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server removed from the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server removed from the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeServer'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
