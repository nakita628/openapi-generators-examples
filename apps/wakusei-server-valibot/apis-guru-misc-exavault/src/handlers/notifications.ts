import { os } from '@orpc/server'
import * as v from 'valibot'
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
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      include: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
