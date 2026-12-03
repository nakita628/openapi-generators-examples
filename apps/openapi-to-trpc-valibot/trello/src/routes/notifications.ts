import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: TrelloIDSchema,
        board: v.optional(v.boolean(), false),
        board_fields: v.optional(BoardFieldsSchema, 'name'),
        card: v.optional(v.boolean(), false),
        card_fields: v.optional(CardFieldsSchema, 'name'),
        display: v.optional(v.boolean(), false),
        entities: v.optional(v.boolean(), false),
        fields: v.optional(NotificationFieldsSchema, 'all'),
        list: v.optional(v.boolean(), false),
        member: v.optional(v.boolean(), true),
        member_fields: v.optional(MemberFieldsSchema, 'avatarHash,fullName,initials,username'),
        memberCreator: v.optional(v.boolean(), true),
        memberCreator_fields: v.optional(
          MemberFieldsSchema,
          'avatarHash,fullName,initials,username',
        ),
        organization: v.optional(v.boolean(), false),
        organization_fields: v.optional(OrganizationFieldsSchema, 'displayName'),
      }),
    )
    .output(v.union([NotificationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsId: t.procedure
    .input(v.object({ id: TrelloIDSchema, unread: v.optional(v.boolean()) }))
    .output(v.union([NotificationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdField: t.procedure
    .input(v.object({ id: TrelloIDSchema, field: NotificationFieldsSchema }))
    .output(v.union([NotificationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsAllRead: t.procedure
    .input(
      v.object({ read: v.optional(v.boolean(), true), ids: v.optional(v.array(TrelloIDSchema)) }),
    )
    .output(v.union([NotificationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdUnread: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.optional(v.string()) }))
    .output(v.union([NotificationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdBoard: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(BoardFieldsSchema, 'all') }))
    .output(v.union([BoardSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdCard: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(CardFieldsSchema, 'all') }))
    .output(v.union([CardSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdList: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(ListFieldsSchema, 'all') }))
    .output(v.union([TrelloListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdMember: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(MemberFieldsSchema, 'all') }))
    .output(v.union([MemberSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdMemberCreator: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(MemberFieldsSchema, 'all') }))
    .output(v.union([MemberSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdOrganization: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(OrganizationFieldsSchema, 'all') }))
    .output(v.union([OrganizationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
