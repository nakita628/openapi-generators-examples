import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          board: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          board_fields: BoardFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          card: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          card_fields: CardFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          display: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          entities: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: NotificationFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          list: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          member: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          member_fields: MemberFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
          memberCreator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          memberCreator_fields: MemberFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
          organization: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          organization_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('displayName')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, unread: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, field: NotificationFieldsSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsAllRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          read: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ids: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdUnread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: BoardFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([BoardSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: CardFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([CardSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: ListFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([TrelloListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: MemberFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([MemberSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdMemberCreator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: MemberFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([MemberSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([OrganizationSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
