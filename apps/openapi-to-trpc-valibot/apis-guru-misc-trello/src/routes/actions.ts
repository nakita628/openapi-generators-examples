import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const actionsRouter = t.router({
  getActionsIdAction: t.procedure
    .input(
      v.object({
        idAction: v.string(),
        display: v.optional(v.string()),
        entities: v.optional(v.string()),
        fields: v.optional(v.string(), 'all'),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsIdAction: t.procedure
    .input(
      v.object({
        idAction: v.string(),
        key: v.string(),
        token: v.string(),
        text: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsIdAction: t.procedure
    .input(v.object({ idAction: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionBoard: t.procedure
    .input(
      v.object({
        idAction: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionBoardField: t.procedure
    .input(
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionCard: t.procedure
    .input(
      v.object({
        idAction: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionCardField: t.procedure
    .input(
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionDisplay: t.procedure
    .input(v.object({ idAction: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionEntities: t.procedure
    .input(v.object({ idAction: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionList: t.procedure
    .input(
      v.object({
        idAction: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionListField: t.procedure
    .input(
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionMember: t.procedure
    .input(
      v.object({
        idAction: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionMemberField: t.procedure
    .input(
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionMemberCreator: t.procedure
    .input(
      v.object({
        idAction: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionMemberCreatorField: t.procedure
    .input(
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionOrganization: t.procedure
    .input(
      v.object({
        idAction: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionOrganizationField: t.procedure
    .input(
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsIdActionText: t.procedure
    .input(
      v.object({
        idAction: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionField: t.procedure
    .input(
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
