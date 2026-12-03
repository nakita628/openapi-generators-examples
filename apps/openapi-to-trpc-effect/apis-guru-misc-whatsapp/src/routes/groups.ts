import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateGroupRequestBodySchema,
  GroupInviteResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure.output(Schema.toStandardSchemaV1(GroupsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroups: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGroupRequestBodySchema))
    .output(Schema.toStandardSchemaV1(GroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String, subject: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdAdmins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          wa_ids: Schema.Array(Schema.String).annotate({
            description: 'The WhatsApp IDs of the people to be added or removed as group admins',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdAdmins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          wa_ids: Schema.Array(Schema.String).annotate({
            description: 'The WhatsApp IDs of the people to be added or removed as group admins',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdIcon: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdIcon: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdIcon: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdInvite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupInviteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdInvite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdLeave: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          wa_ids: Schema.Array(Schema.String).annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
