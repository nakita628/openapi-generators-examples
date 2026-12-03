import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: TrelloIDSchema,
      'board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'board_fields?': BoardFieldsSchema,
      'card?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'card_fields?': CardFieldsSchema,
      'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': NotificationFieldsSchema,
      'list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member_fields?': MemberFieldsSchema,
      'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'memberCreator_fields?': MemberFieldsSchema,
      'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'organization_fields?': OrganizationFieldsSchema,
    }),
  )
  .output(NotificationSchema)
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
    type({
      id: TrelloIDSchema,
      'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdField = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/{field}',
    summary: 'Get a field of a Notification',
    description: 'Get a specific property of a notification',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, field: NotificationFieldsSchema }))
  .output(NotificationSchema)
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
    type({
      'read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrelloIDSchema).array(),
        ),
      ),
    }),
  )
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsIdUnread = os
  .route({
    method: 'PUT',
    path: '/notifications/{id}/unread',
    summary: "Update Notification's read status",
    description: "Update Notification's read status",
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'value?': type('string') }))
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdBoard = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/board',
    summary: 'Get the Board a Notification is on',
    description: 'Get the board a notification is associated with',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': BoardFieldsSchema }))
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdCard = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/card',
    summary: 'Get the Card a Notification is on',
    description: 'Get the card a notification is associated with',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': CardFieldsSchema }))
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdList = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/list',
    summary: 'Get the List a Notification is on',
    description: 'Get the list a notification is associated with',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': ListFieldsSchema }))
  .output(TrelloListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdMember = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/member',
    summary: 'Get the Member a Notification is about (not the creator)',
    description: 'Get the member (not the creator) a notification is about',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdMemberCreator = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/memberCreator',
    summary: 'Get the Member who created the Notification',
    description: 'Get the member who created the notification',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdOrganization = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/organization',
    summary: "Get a Notification's associated Organization",
    description: 'Get the organization a notification is associated with',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': OrganizationFieldsSchema }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
