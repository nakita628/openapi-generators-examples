import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EmptyResponseSchema,
  NotificationCollectionResponseSchema,
  NotificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
              'file',
              'folder',
              'shared_folder',
              'send_receipt',
              'share_receipt',
              'file_drop',
            ]),
          ),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          include: Schema.optionalKey(Schema.Literals(['resource', 'share', 'user'])),
          action: Schema.optionalKey(
            Schema.Literals(['connect', 'download', 'upload', 'delete', 'all']).annotate({
              jsonSchemaExamples: ['all'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['upload', 'download', 'delete', 'all']).annotate({
            description:
              'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            jsonSchemaExamples: ['upload'],
          }),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom message to include in notification emails.',
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
              jsonSchemaExamples: [['myemail@example.com']],
            }),
          ),
          resource: Schema.String.annotate({
            description:
              'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
          }),
          sendEmail: Schema.Boolean.annotate({
            description:
              'Set to true if the user should be notified by email when the notification is triggered.',
            jsonSchemaExamples: [true],
          }),
          type: Schema.Literals(['file', 'folder']).annotate({
            description:
              "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
            jsonSchemaExamples: ['file'],
          }),
          usernames: Schema.Array(Schema.String).annotate({
            description:
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(EmptyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          action: Schema.optionalKey(
            Schema.Literals(['upload', 'download', 'delete', 'all']).annotate({
              description:
                'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
              jsonSchemaExamples: ['all'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Custom message to insert into the notification emails, along with the matching activity.',
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
              jsonSchemaExamples: [['myemail@example.com']],
            }),
          ),
          sendEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether an email should be sent to the recipients when matching activity happens.',
              jsonSchemaExamples: [true],
            }),
          ),
          usernames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
              jsonSchemaExamples: [['notice_user_all']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
