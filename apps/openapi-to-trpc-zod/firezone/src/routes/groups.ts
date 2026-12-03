import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GroupCreateRequestSchema,
  GroupListResponseSchema,
  GroupResponseSchema,
  MembershipListResponseSchema,
  MembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        directory_id: z.string().exactOptional(),
        entity_type: z.string().exactOptional(),
      }),
    )
    .output(GroupListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(GroupCreateRequestSchema)
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdMemberships: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(MembershipListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdMemberships: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        memberships: z
          .array(z.object({ actor_id: z.uuid().meta({ description: 'Actor ID' }).exactOptional() }))
          .meta({
            examples: [
              [
                { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
                { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
              ],
            ],
          }),
      }),
    )
    .output(MembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdMemberships: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        memberships: z.object({
          add: z
            .array(z.uuid().meta({ description: 'Actor ID' }))
            .meta({
              description: 'Array of Actor IDs',
              examples: [['4ddfa557-7dfc-484f-894c-2024ec3fe9f7']],
            })
            .exactOptional(),
          remove: z
            .array(z.uuid().meta({ description: 'Actor ID' }))
            .meta({
              description: 'Array of Actor IDs',
              examples: [['89d22f71-939d-442d-b148-897b730adfb4']],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(MembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        group: z.object({
          name: z
            .string()
            .meta({ description: 'Group Name', examples: ['Engineering'] })
            .exactOptional(),
        }),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        group: z.object({
          name: z
            .string()
            .meta({ description: 'Group Name', examples: ['Engineering'] })
            .exactOptional(),
        }),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
