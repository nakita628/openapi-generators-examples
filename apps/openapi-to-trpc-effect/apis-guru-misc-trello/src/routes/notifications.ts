import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotificationsAllRead: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          display: Schema.optionalKey(Schema.String),
          entities: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          list: Schema.optionalKey(Schema.String),
          card: Schema.optionalKey(Schema.String),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          organization: Schema.optionalKey(Schema.String),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('displayName')),
          ),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          key: Schema.String,
          token: Schema.String,
          unread: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationBoardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationCardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationDisplay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idNotification: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idNotification: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationListField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberCreator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberCreatorField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationOrganizationField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdNotificationUnread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idNotification: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
