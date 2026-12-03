import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  NameIdPairSchema,
  NotificationLevelSchema,
  NotificationResultDtoSchema,
  NotificationTypeInfoSchema,
  NotificationsSummaryDtoSchema,
} from '../components'

const t = initTRPC.create()

export const NotificationsRouter = t.router({
  postNotificationsAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The URL of the notification.' }),
          ),
          level: Schema.optionalKey(NotificationLevelSchema),
          name: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({ description: 'The name of the notification.' }),
          description: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({ description: 'The description of the notification.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsServices: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationTypeInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(NotificationResultDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUserIdRead: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsUserIdSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(NotificationsSummaryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUserIdUnread: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
