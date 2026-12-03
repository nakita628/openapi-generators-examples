import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NotificationCollectionResponseSchema,
  NotificationResponseSchema,
} from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    tags: ['Notifications'],
    summary: 'Get a list of notifications',
    description:
      'Get a list of all the [notifications](/docs/account/06-notifications) you have access to. You can use sorting and filtering to limit the returned list.\n\n**Notes:**\n  - Authenticated user should have [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions)',
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      type: z
        .enum(['file', 'folder', 'shared_folder', 'send_receipt', 'share_receipt', 'file_drop'])
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      sort: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(25)
        .exactOptional(),
      include: z.enum(['resource', 'share', 'user']).exactOptional(),
      action: z
        .enum(['connect', 'download', 'upload', 'delete', 'all'])
        .meta({ examples: ['all'] })
        .exactOptional(),
    }),
  )
  .output(NotificationCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotifications = os
  .route({
    method: 'POST',
    path: '/notifications',
    tags: ['Notifications'],
    summary: 'Create a new notification',
    description:
      'Create a new notification for a [resource](#section/Identifying-Resources) in your account. Notifications can be sent via email or webhook;\n\n- To enable email, pass an array of email addresses to the `recipients` parameter of this call. \n- To enable webhooks, setup the webhook callback URL in your account settings via [PATCH /account](#operation/updateAccount). \n\n**Notes:**\n  - Authenticated user should have [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions)\n',
    successStatus: 201,
    successDescription: 'Successful Operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsId = os
  .route({
    method: 'GET',
    path: '/notifications/{id}',
    tags: ['Notifications'],
    summary: 'Get notification details',
    description:
      "Get the details for a notification with a specific ID number. You'll be able to review its path, triggers and who's getting the notification. \n\n**Notes**\n\n- You need to have the [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to view the detail for a notification.\n- You can only retrieve notifications owned by your user account.",
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      include: z.string().exactOptional(),
    }),
  )
  .output(NotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationsId = os
  .route({
    method: 'DELETE',
    path: '/notifications/{id}',
    tags: ['Notifications'],
    summary: 'Delete a notification',
    description:
      'Deletes a notification. Note that deleting a notification _only_ deletes the notification &ndash; it does not delete any underlying files or folders.\n\n**Notes:**\n\n- You need to have the [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to update a notification.\n- You can only delete notifications owned by your user account.',
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationsId = os
  .route({
    method: 'PATCH',
    path: '/notifications/{id}',
    tags: ['Notifications'],
    summary: 'Update a notification',
    description:
      'Update an existing notification. You can add additional emails or change the action or users that cause a notification to trigger. \n\nWhen updating recipient emails, make sure your `recipients` parameter contains the full list of people who should be included on the notification. If you resend the list without an existing recipient, they will be deleted from the notification emails. \n\n**Notes:**\n\n- You need to have the [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to update a notification.\n- You can only change notifications owned by your user account.',
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
