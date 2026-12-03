import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNotificationsEmailTemplates = os
  .route({
    method: 'GET',
    path: '/notifications/email-templates',
    tags: ['Notifications'],
    summary: 'List email templates',
    description:
      'Queries email templates.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
  })
  .input(
    v.object({
      start: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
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
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      eventTypeName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsEmailTemplates = os
  .route({
    method: 'POST',
    path: '/notifications/email-templates',
    tags: ['Notifications'],
    summary: 'Create an email template',
    description:
      'Creates an email template.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsEmailTemplatesId = os
  .route({
    method: 'GET',
    path: '/notifications/email-templates/{id}',
    tags: ['Notifications'],
    summary: 'Retrieve an email template',
    description:
      'Queries the email template of the specified ID.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsEmailTemplatesId = os
  .route({
    method: 'PUT',
    path: '/notifications/email-templates/{id}',
    tags: ['Notifications'],
    summary: 'Update an email template',
    description:
      'Updates an email template.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationsEmailTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/notifications/email-templates/{id}',
    tags: ['Notifications'],
    summary: 'Delete an email template',
    description:
      'Deletes an email template.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationsHistory = os
  .route({
    method: 'DELETE',
    path: '/notifications/history',
    tags: ['Notifications'],
    summary: 'Delete notification histories for an account',
    description:
      'Delete all notification histories for the given account. All email and callout notifications for this account will be deleted upon successful operation.\n\n**Note**: This operation is only available if you have the Notification and the Configurable Event features enabled.\n',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsHistoryTasksId = os
  .route({
    method: 'GET',
    path: '/notifications/history/tasks/{id}',
    tags: ['Notifications'],
    summary: 'Retrieve a notification history deletion task',
    description:
      'Get the notification history deletion task by ID.\n\n**Note**: This operation is only available if you have the Notification and the Configurable Event features enabled.\n',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsNotificationDefinitions = os
  .route({
    method: 'GET',
    path: '/notifications/notification-definitions',
    tags: ['Notifications'],
    summary: 'List notification definitions',
    description:
      'Queries notification definitions with the specified filters.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
  })
  .input(
    v.object({
      start: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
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
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      profileId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      eventTypeName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      emailTemplateId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsNotificationDefinitions = os
  .route({
    method: 'POST',
    path: '/notifications/notification-definitions',
    tags: ['Notifications'],
    summary: 'Create a notification definition',
    description:
      'Creates a notification definition. If a filter rule is specified, it will be evaluated to\nsee if the notification definition is qualified to handle the incoming events \nduring runtime. If the notification is qualified, it will send the email and\ninvoke the callout if it has an email template or a callout. See a step-by-step guide for\n[creating a custom notification](https://www.zuora.com/developer/api-guides/#Callout-to-external-system-for-provisioning-or-entitlements)\nin [Zuora API Guides](https://www.zuora.com/developer/api-guides/).\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsNotificationDefinitionsId = os
  .route({
    method: 'GET',
    path: '/notifications/notification-definitions/{id}',
    tags: ['Notifications'],
    summary: 'Retrieve a notification definition',
    description:
      'Queries the notification definition of the given ID.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsNotificationDefinitionsId = os
  .route({
    method: 'PUT',
    path: '/notifications/notification-definitions/{id}',
    tags: ['Notifications'],
    summary: 'Update a notification definition',
    description:
      'Updates a notification definition.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationsNotificationDefinitionsId = os
  .route({
    method: 'DELETE',
    path: '/notifications/notification-definitions/{id}',
    tags: ['Notifications'],
    summary: 'Delete a notification definition',
    description:
      'Deletes a notification definition.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
