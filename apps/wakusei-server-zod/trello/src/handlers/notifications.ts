import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: TrelloIDSchema,
      board: z.stringbool().default(false).exactOptional(),
      board_fields: BoardFieldsSchema.default('name').exactOptional(),
      card: z.stringbool().default(false).exactOptional(),
      card_fields: CardFieldsSchema.default('name').exactOptional(),
      display: z.stringbool().default(false).exactOptional(),
      entities: z.stringbool().default(false).exactOptional(),
      fields: NotificationFieldsSchema.default('all').exactOptional(),
      list: z.stringbool().default(false).exactOptional(),
      member: z.stringbool().default(true).exactOptional(),
      member_fields: MemberFieldsSchema.default(
        'avatarHash,fullName,initials,username',
      ).exactOptional(),
      memberCreator: z.stringbool().default(true).exactOptional(),
      memberCreator_fields: MemberFieldsSchema.default(
        'avatarHash,fullName,initials,username',
      ).exactOptional(),
      organization: z.stringbool().default(false).exactOptional(),
      organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
    }),
  )
  .output(z.xor([NotificationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsId = os
  .route({
    method: 'PUT',
    path: '/notifications/{id}',
    summary: "Update a Notification's read status",
    description: 'Update the read status of a notification',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, unread: z.stringbool().exactOptional() }))
  .output(z.xor([NotificationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdField = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/{field}',
    summary: 'Get a field of a Notification',
    description: 'Get a specific property of a notification',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, field: NotificationFieldsSchema }))
  .output(z.xor([NotificationSchema]))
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
    z.object({
      read: z.stringbool().default(true).exactOptional(),
      ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrelloIDSchema),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.xor([NotificationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsIdUnread = os
  .route({
    method: 'PUT',
    path: '/notifications/{id}/unread',
    summary: "Update Notification's read status",
    description: "Update Notification's read status",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: z.string().exactOptional() }))
  .output(z.xor([NotificationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdBoard = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/board',
    summary: 'Get the Board a Notification is on',
    description: 'Get the board a notification is associated with',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: BoardFieldsSchema.default('all').exactOptional() }))
  .output(z.xor([BoardSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdCard = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/card',
    summary: 'Get the Card a Notification is on',
    description: 'Get the card a notification is associated with',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: CardFieldsSchema.default('all').exactOptional() }))
  .output(z.xor([CardSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdList = os
  .route({
    method: 'GET',
    path: '/notifications/{id}/list',
    summary: 'Get the List a Notification is on',
    description: 'Get the list a notification is associated with',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: ListFieldsSchema.default('all').exactOptional() }))
  .output(z.xor([TrelloListSchema]))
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
    z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
  )
  .output(z.xor([MemberSchema]))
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
    z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
  )
  .output(z.xor([MemberSchema]))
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
    z.object({
      id: TrelloIDSchema,
      fields: OrganizationFieldsSchema.default('all').exactOptional(),
    }),
  )
  .output(z.xor([OrganizationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
