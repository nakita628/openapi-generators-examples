import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getNotificationsId = os
  .route({
    method: 'GET',
    path: '/notifications/{id}',
    summary: 'Get a Notification',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: TrelloIDSchema,
      board: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      board_fields: v.optional(v.optional(BoardFieldsSchema, 'name')),
      card: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      card_fields: v.optional(v.optional(CardFieldsSchema, 'name')),
      display: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      entities: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.optional(NotificationFieldsSchema, 'all')),
      list: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      member: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      member_fields: v.optional(
        v.optional(MemberFieldsSchema, 'avatarHash,fullName,initials,username'),
      ),
      memberCreator: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      memberCreator_fields: v.optional(
        v.optional(MemberFieldsSchema, 'avatarHash,fullName,initials,username'),
      ),
      organization: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      organization_fields: v.optional(v.optional(OrganizationFieldsSchema, 'displayName')),
    }),
  )
  .output(v.union([NotificationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsId = os
  .route({
    method: 'PUT',
    path: '/notifications/{id}',
    summary: "Update a Notification's read status",
    description: 'Update the read status of a notification',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: TrelloIDSchema,
      unread: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.union([NotificationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdField = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/{field}',
    summary: 'Get a field of a Notification',
    description: 'Get a specific property of a notification',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, field: NotificationFieldsSchema }))
  .output(v.union([NotificationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsAllRead = os
  .route({
    method: 'POST',
    path: '/notifications/all/read',
    summary: 'Mark all Notifications as read',
    description: 'Mark all notifications as read',
    successDescription: 'Success',
  })
  .input(
    v.object({
      read: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TrelloIDSchema),
        ),
      ),
    }),
  )
  .output(v.union([NotificationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsIdUnread = os
  .route({
    method: 'PUT',
    path: '/notifications/{id}/unread',
    summary: "Update Notification's read status",
    description: "Update Notification's read status",
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, value: v.optional(v.string()) }))
  .output(v.union([NotificationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdBoard = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/board',
    summary: 'Get the Board a Notification is on',
    description: 'Get the board a notification is associated with',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(BoardFieldsSchema, 'all')) }))
  .output(v.union([BoardSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdCard = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/card',
    summary: 'Get the Card a Notification is on',
    description: 'Get the card a notification is associated with',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(CardFieldsSchema, 'all')) }))
  .output(v.union([CardSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdList = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/list',
    summary: 'Get the List a Notification is on',
    description: 'Get the list a notification is associated with',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(ListFieldsSchema, 'all')) }))
  .output(v.union([TrelloListSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdMember = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/member',
    summary: 'Get the Member a Notification is about (not the creator)',
    description: 'Get the member (not the creator) a notification is about',
    successDescription: 'Success',
  })
  .input(
    v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(MemberFieldsSchema, 'all')) }),
  )
  .output(v.union([MemberSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdMemberCreator = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/memberCreator',
    summary: 'Get the Member who created the Notification',
    description: 'Get the member who created the notification',
    successDescription: 'Success',
  })
  .input(
    v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(MemberFieldsSchema, 'all')) }),
  )
  .output(v.union([MemberSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdOrganization = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/organization',
    summary: "Get a Notification's associated Organization",
    description: 'Get the organization a notification is associated with',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
    }),
  )
  .output(v.union([OrganizationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
