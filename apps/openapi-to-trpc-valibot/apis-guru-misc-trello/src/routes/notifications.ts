import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotificationsAllRead: t.procedure
    .input(v.object({ key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotification: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        display: v.optional(v.string()),
        entities: v.optional(v.string()),
        fields: v.optional(v.string(), 'all'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        board: v.optional(v.string()),
        board_fields: v.optional(v.string(), 'name'),
        list: v.optional(v.string()),
        card: v.optional(v.string()),
        card_fields: v.optional(v.string(), 'name'),
        organization: v.optional(v.string()),
        organization_fields: v.optional(v.string(), 'displayName'),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdNotification: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        key: v.string(),
        token: v.string(),
        unread: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationBoard: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationBoardField: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationCard: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationCardField: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationDisplay: t.procedure
    .input(v.object({ idNotification: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationEntities: t.procedure
    .input(v.object({ idNotification: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationList: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationListField: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMember: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberField: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberCreator: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberCreatorField: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationOrganization: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationOrganizationField: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdNotificationUnread: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationField: t.procedure
    .input(
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
