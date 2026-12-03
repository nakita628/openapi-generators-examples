import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateGroupRequestBodySchema,
  GroupInviteResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure.output(GroupsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroups: t.procedure
    .input(CreateGroupRequestBodySchema)
    .output(GroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(z.object({ GroupId: z.string() }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupId: t.procedure
    .input(z.object({ GroupId: z.string(), subject: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdAdmins: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        wa_ids: z
          .array(z.string())
          .meta({
            description: 'The WhatsApp IDs of the people to be added or removed as group admins',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdAdmins: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        wa_ids: z
          .array(z.string())
          .meta({
            description: 'The WhatsApp IDs of the people to be added or removed as group admins',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdIcon: t.procedure.input(z.object({ GroupId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsGroupIdIcon: t.procedure.input(z.object({ GroupId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGroupsGroupIdIcon: t.procedure.input(z.object({ GroupId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsGroupIdInvite: t.procedure
    .input(z.object({ GroupId: z.string() }))
    .output(GroupInviteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdInvite: t.procedure.input(z.object({ GroupId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsGroupIdLeave: t.procedure.input(z.object({ GroupId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGroupsGroupIdParticipants: t.procedure
    .input(z.object({ GroupId: z.string(), wa_ids: z.array(z.string()).meta({ description: '' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
