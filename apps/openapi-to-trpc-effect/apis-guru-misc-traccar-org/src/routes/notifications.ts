import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotificationSchema, NotificationTypeSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Boolean),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          groupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          refresh: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationSchema))
    .output(Schema.toStandardSchemaV1(NotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsTest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          always: Schema.optionalKey(Schema.Boolean),
          attributes: Schema.optionalKey(Schema.Struct({})),
          calendarId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          mail: Schema.optionalKey(Schema.Boolean),
          sms: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(Schema.String),
          web: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
