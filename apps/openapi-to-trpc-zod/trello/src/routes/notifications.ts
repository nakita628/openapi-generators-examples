import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BoardFieldsSchema,
  BoardSchema,
  CardFieldsSchema,
  CardSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  MemberSchema,
  NotificationFieldsSchema,
  NotificationSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  TrelloIDSchema,
  TrelloListSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotificationsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        board: z.boolean().default(false).exactOptional(),
        board_fields: BoardFieldsSchema.default('name').exactOptional(),
        card: z.boolean().default(false).exactOptional(),
        card_fields: CardFieldsSchema.default('name').exactOptional(),
        display: z.boolean().default(false).exactOptional(),
        entities: z.boolean().default(false).exactOptional(),
        fields: NotificationFieldsSchema.default('all').exactOptional(),
        list: z.boolean().default(false).exactOptional(),
        member: z.boolean().default(true).exactOptional(),
        member_fields: MemberFieldsSchema.default(
          'avatarHash,fullName,initials,username',
        ).exactOptional(),
        memberCreator: z.boolean().default(true).exactOptional(),
        memberCreator_fields: MemberFieldsSchema.default(
          'avatarHash,fullName,initials,username',
        ).exactOptional(),
        organization: z.boolean().default(false).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
      }),
    )
    .output(z.xor([NotificationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsId: t.procedure
    .input(z.object({ id: TrelloIDSchema, unread: z.boolean().exactOptional() }))
    .output(z.xor([NotificationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdField: t.procedure
    .input(z.object({ id: TrelloIDSchema, field: NotificationFieldsSchema }))
    .output(z.xor([NotificationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsAllRead: t.procedure
    .input(
      z.object({
        read: z.boolean().default(true).exactOptional(),
        ids: z.array(TrelloIDSchema).exactOptional(),
      }),
    )
    .output(z.xor([NotificationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdUnread: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: z.string().exactOptional() }))
    .output(z.xor([NotificationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdBoard: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: BoardFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([BoardSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdCard: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: CardFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([CardSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdList: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: ListFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([TrelloListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdMember: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([MemberSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdMemberCreator: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([MemberSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdOrganization: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
      }),
    )
    .output(z.xor([OrganizationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
