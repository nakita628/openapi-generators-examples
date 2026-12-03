import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  NotificationCollectionResponseSchema,
  NotificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      v.object({
        type: v.optional(
          v.picklist([
            'file',
            'folder',
            'shared_folder',
            'send_receipt',
            'share_receipt',
            'file_drop',
          ]),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        sort: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          25,
        ),
        include: v.optional(v.picklist(['resource', 'share', 'user'])),
        action: v.optional(
          v.pipe(
            v.picklist(['connect', 'download', 'upload', 'delete', 'all']),
            v.metadata({ examples: ['all'] }),
          ),
        ),
      }),
    )
    .output(NotificationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(
      v.object({
        action: v.pipe(
          v.picklist(['upload', 'download', 'delete', 'all']),
          v.description(
            'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
          ),
          v.metadata({ examples: ['upload'] }),
        ),
        message: v.optional(
          v.pipe(v.string(), v.description('Custom message to include in notification emails.')),
        ),
        recipients: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
            ),
            v.metadata({ examples: [['myemail@example.com']] }),
          ),
        ),
        resource: v.pipe(
          v.string(),
          v.description(
            'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
          ),
        ),
        sendEmail: v.pipe(
          v.boolean(),
          v.description(
            'Set to true if the user should be notified by email when the notification is triggered.',
          ),
          v.metadata({ examples: [true] }),
        ),
        type: v.pipe(
          v.picklist(['file', 'folder']),
          v.description(
            "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
          ),
          v.metadata({ examples: ['file'] }),
        ),
        usernames: v.pipe(
          v.array(v.string()),
          v.description(
            "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
          ),
        ),
      }),
    )
    .output(NotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), include: v.optional(v.string()) }))
    .output(NotificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        action: v.optional(
          v.pipe(
            v.picklist(['upload', 'download', 'delete', 'all']),
            v.description(
              'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            ),
            v.metadata({ examples: ['all'] }),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Custom message to insert into the notification emails, along with the matching activity.',
            ),
          ),
        ),
        recipients: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
            ),
            v.metadata({ examples: [['myemail@example.com']] }),
          ),
        ),
        sendEmail: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether an email should be sent to the recipients when matching activity happens.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        usernames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
            ),
            v.metadata({ examples: [['notice_user_all']] }),
          ),
        ),
      }),
    )
    .output(NotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
