import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ GroupId: v.string() }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupId: t.procedure
    .input(v.object({ GroupId: v.string(), subject: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdAdmins: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        wa_ids: v.pipe(
          v.array(v.string()),
          v.description('The WhatsApp IDs of the people to be added or removed as group admins'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdAdmins: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        wa_ids: v.pipe(
          v.array(v.string()),
          v.description('The WhatsApp IDs of the people to be added or removed as group admins'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdIcon: t.procedure.input(v.object({ GroupId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsGroupIdIcon: t.procedure.input(v.object({ GroupId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGroupsGroupIdIcon: t.procedure.input(v.object({ GroupId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsGroupIdInvite: t.procedure
    .input(v.object({ GroupId: v.string() }))
    .output(GroupInviteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdInvite: t.procedure.input(v.object({ GroupId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsGroupIdLeave: t.procedure.input(v.object({ GroupId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGroupsGroupIdParticipants: t.procedure
    .input(
      v.object({ GroupId: v.string(), wa_ids: v.pipe(v.array(v.string()), v.description('')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
