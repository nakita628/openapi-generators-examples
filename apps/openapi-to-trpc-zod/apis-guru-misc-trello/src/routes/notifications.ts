import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotificationsAllRead: t.procedure
    .input(z.object({ key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotification: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        display: z.string().exactOptional(),
        entities: z.string().exactOptional(),
        fields: z.string().default('all').exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
        list: z.string().exactOptional(),
        card: z.string().exactOptional(),
        card_fields: z.string().default('name').exactOptional(),
        organization: z.string().exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdNotification: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        key: z.string(),
        token: z.string(),
        unread: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationBoard: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationBoardField: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationCard: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationCardField: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationDisplay: t.procedure
    .input(z.object({ idNotification: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationEntities: t.procedure
    .input(z.object({ idNotification: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationList: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationListField: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMember: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberField: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberCreator: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberCreatorField: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationOrganization: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationOrganizationField: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdNotificationUnread: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationField: t.procedure
    .input(
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
