import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GroupEntitySchema,
  GroupUserEntitySchema,
  PermissionEntitySchema,
  UserEntitySchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        ids: z.string().exactOptional(),
      }),
    )
    .output(z.array(GroupEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure.output(GroupEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGroupsGroupIdMembershipsUserId: t.procedure
    .input(z.object({ group_id: z.int32(), user_id: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdMembershipsUserId: t.procedure
    .input(z.object({ group_id: z.int32(), user_id: z.int32() }))
    .output(GroupUserEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdPermissions: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        path: z.string().exactOptional(),
        group_id: z.string(),
        user_id: z.string().exactOptional(),
        include_groups: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(PermissionEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdUsers: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        group_id: z.int32(),
      }),
    )
    .output(z.array(GroupUserEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdUsers: t.procedure
    .input(z.object({ group_id: z.int32() }))
    .output(UserEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(GroupEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchGroupsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(GroupEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
