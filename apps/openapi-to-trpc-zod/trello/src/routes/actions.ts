import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: TrelloIDSchema,
        display: z.boolean().default(true).exactOptional(),
        entities: z.boolean().default(false).exactOptional(),
        fields: z.string().default('all').exactOptional(),
        member: z.boolean().default(true).exactOptional(),
        member_fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
        memberCreator: z.boolean().default(true).exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash,fullName,initials,username')
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsId: t.procedure
    .input(z.object({ id: TrelloIDSchema, text: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsId: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionsIdField: t.procedure
    .input(z.object({ id: TrelloIDSchema, field: ActionFieldsSchema }))
    .output(ActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdBoard: t.procedure
    .input(z.object({ id: TrelloIDSchema, fields: BoardFieldsSchema.exactOptional() }))
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdCard: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: CardFieldsSchema.default('all').exactOptional() }),
    )
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdList: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: ListFieldsSchema.default('all').exactOptional() }),
    )
    .output(TrelloListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdMember: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdMemberCreator: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdOrganization: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsIdText: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactions: t.procedure
    .input(
      z.object({
        idAction: TrelloIDSchema,
        member: z.boolean().default(true).exactOptional(),
        emoji: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsIdActionReactions: t.procedure
    .input(
      z.object({
        idAction: TrelloIDSchema,
        shortName: z
          .string()
          .meta({
            description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
          })
          .exactOptional(),
        skinVariation: z
          .string()
          .meta({ description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)' })
          .exactOptional(),
        native: z
          .string()
          .meta({ description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)' })
          .exactOptional(),
        unified: z
          .string()
          .meta({ description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactionsId: t.procedure
    .input(
      z.object({
        idAction: TrelloIDSchema,
        id: TrelloIDSchema,
        member: z.boolean().default(true).exactOptional(),
        emoji: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsIdActionReactionsId: t.procedure
    .input(z.object({ idAction: TrelloIDSchema, id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactionsSummary: t.procedure
    .input(z.object({ idAction: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
