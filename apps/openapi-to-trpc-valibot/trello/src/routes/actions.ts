import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActionFieldsSchema,
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  CardFieldsSchema,
  CardSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  MemberSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  TrelloIDSchema,
  TrelloListSchema,
} from '../components'

const t = initTRPC.create()

export const actionsRouter = t.router({
  getActionsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        display: v.optional(v.boolean(), true),
        entities: v.optional(v.boolean(), false),
        fields: v.optional(v.string(), 'all'),
        member: v.optional(v.boolean(), true),
        member_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
        memberCreator: v.optional(v.boolean(), true),
        memberCreator_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsId: t.procedure
    .input(v.object({ id: TrelloIDSchema, text: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsId: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionsIdField: t.procedure
    .input(v.object({ id: TrelloIDSchema, field: ActionFieldsSchema }))
    .output(ActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdBoard: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(BoardFieldsSchema) }))
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdCard: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(CardFieldsSchema, 'all') }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdList: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(ListFieldsSchema, 'all') }))
    .output(TrelloListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdMember: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(MemberFieldsSchema, 'all') }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdMemberCreator: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(MemberFieldsSchema, 'all') }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdOrganization: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(OrganizationFieldsSchema, 'all') }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsIdText: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactions: t.procedure
    .input(
      v.object({
        idAction: TrelloIDSchema,
        member: v.optional(v.boolean(), true),
        emoji: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsIdActionReactions: t.procedure
    .input(
      v.object({
        idAction: TrelloIDSchema,
        shortName: v.optional(
          v.pipe(
            v.string(),
            v.description('The primary `shortName` of the emoji to add. See [/emoji](#emoji)'),
          ),
        ),
        skinVariation: v.optional(
          v.pipe(
            v.string(),
            v.description('The `skinVariation` of the emoji to add. See [/emoji](#emoji)'),
          ),
        ),
        native: v.optional(
          v.pipe(
            v.string(),
            v.description('The emoji to add as a native unicode emoji. See [/emoji](#emoji)'),
          ),
        ),
        unified: v.optional(
          v.pipe(
            v.string(),
            v.description('The `unified` value of the emoji to add. See [/emoji](#emoji)'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactionsId: t.procedure
    .input(
      v.object({
        idAction: TrelloIDSchema,
        id: TrelloIDSchema,
        member: v.optional(v.boolean(), true),
        emoji: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsIdActionReactionsId: t.procedure
    .input(v.object({ idAction: TrelloIDSchema, id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactionsSummary: t.procedure
    .input(v.object({ idAction: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
