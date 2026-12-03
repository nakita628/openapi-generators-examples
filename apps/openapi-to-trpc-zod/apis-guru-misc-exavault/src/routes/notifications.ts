import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NotificationCollectionResponseSchema,
  NotificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      z.object({
        type: z
          .enum(['file', 'folder', 'shared_folder', 'send_receipt', 'share_receipt', 'file_drop'])
          .exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        sort: z.string().exactOptional(),
        limit: z.int32().default(25).exactOptional(),
        include: z.enum(['resource', 'share', 'user']).exactOptional(),
        action: z
          .enum(['connect', 'download', 'upload', 'delete', 'all'])
          .meta({ examples: ['all'] })
          .exactOptional(),
      }),
    )
    .output(NotificationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(
      z.object({
        action: z
          .enum(['upload', 'download', 'delete', 'all'])
          .meta({
            description:
              'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            examples: ['upload'],
          }),
        message: z
          .string()
          .meta({ description: 'Custom message to include in notification emails.' })
          .exactOptional(),
        recipients: z
          .array(z.email())
          .meta({
            description:
              "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
            examples: [['myemail@example.com']],
          })
          .exactOptional(),
        resource: z
          .string()
          .meta({
            description:
              'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
          }),
        sendEmail: z
          .boolean()
          .meta({
            description:
              'Set to true if the user should be notified by email when the notification is triggered.',
            examples: [true],
          }),
        type: z
          .enum(['file', 'folder'])
          .meta({
            description:
              "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
            examples: ['file'],
          }),
        usernames: z
          .array(z.string())
          .meta({
            description:
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
          }),
      }),
    )
    .output(NotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsId: t.procedure
    .input(z.object({ id: z.int(), include: z.string().exactOptional() }))
    .output(NotificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        action: z
          .enum(['upload', 'download', 'delete', 'all'])
          .meta({
            description:
              'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            examples: ['all'],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'Custom message to insert into the notification emails, along with the matching activity.',
          })
          .exactOptional(),
        recipients: z
          .array(z.email())
          .meta({
            description:
              "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
            examples: [['myemail@example.com']],
          })
          .exactOptional(),
        sendEmail: z
          .boolean()
          .meta({
            description:
              'Whether an email should be sent to the recipients when matching activity happens.',
            examples: [true],
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
            examples: [['notice_user_all']],
          })
          .exactOptional(),
      }),
    )
    .output(NotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
