import { os } from '@orpc/server'
import * as z from 'zod'

export const postNotificationsAllRead = os
  .route({
    method: 'POST',
    path: '/notifications/all/read',
    tags: ['notification'],
    summary: 'addNotificationsAllRead()',
    successDescription: 'Success',
  })
  .input(z.object({ key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotification = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}',
    tags: ['notification'],
    summary: 'getNotificationsByIdNotification()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idNotification: z.string(),
      display: z.string().exactOptional(),
      entities: z.string().exactOptional(),
      fields: z.string().default('all').exactOptional(),
      memberCreator: z.string().exactOptional(),
      memberCreator_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      board: z.string().exactOptional(),
      board_fields: z.string().default('name').exactOptional(),
      list: z.string().exactOptional(),
      card: z.string().exactOptional(),
      card_fields: z.string().default('name').exactOptional(),
      organization: z.string().exactOptional(),
      organization_fields: z.string().default('displayName').exactOptional(),
      member: z.string().exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsIdNotification = os
  .route({
    method: 'PUT',
    path: '/notifications/{idNotification}',
    tags: ['notification'],
    summary: 'updateNotificationsByIdNotification()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idNotification: z.string(),
      key: z.string(),
      token: z.string(),
      unread: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationBoard = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/board',
    tags: ['notification'],
    summary: 'getNotificationsBoardByIdNotification()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idNotification: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationBoardField = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/board/{field}',
    tags: ['notification'],
    summary: 'getNotificationsBoardByIdNotificationByField()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idNotification: z.string(), field: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationCard = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/card',
    tags: ['notification'],
    summary: 'getNotificationsCardByIdNotification()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idNotification: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationCardField = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/card/{field}',
    tags: ['notification'],
    summary: 'getNotificationsCardByIdNotificationByField()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idNotification: z.string(), field: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationDisplay = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/display',
    tags: ['notification'],
    summary: 'getNotificationsDisplayByIdNotification()',
    successDescription: 'Success',
  })
  .input(z.object({ idNotification: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationEntities = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/entities',
    tags: ['notification'],
    summary: 'getNotificationsEntitiesByIdNotification()',
    successDescription: 'Success',
  })
  .input(z.object({ idNotification: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationList = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/list',
    tags: ['notification'],
    summary: 'getNotificationsListByIdNotification()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idNotification: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationListField = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/list/{field}',
    tags: ['notification'],
    summary: 'getNotificationsListByIdNotificationByField()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idNotification: z.string(), field: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationMember = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/member',
    tags: ['notification'],
    summary: 'getNotificationsMemberByIdNotification()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idNotification: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationMemberField = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/member/{field}',
    tags: ['notification'],
    summary: 'getNotificationsMemberByIdNotificationByField()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idNotification: z.string(), field: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationMemberCreator = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/memberCreator',
    tags: ['notification'],
    summary: 'getNotificationsMemberCreatorByIdNotification()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idNotification: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationMemberCreatorField = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/memberCreator/{field}',
    tags: ['notification'],
    summary: 'getNotificationsMemberCreatorByIdNotificationByField()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idNotification: z.string(), field: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationOrganization = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/organization',
    tags: ['notification'],
    summary: 'getNotificationsOrganizationByIdNotification()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idNotification: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationOrganizationField = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/organization/{field}',
    tags: ['notification'],
    summary: 'getNotificationsOrganizationByIdNotificationByField()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idNotification: z.string(), field: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsIdNotificationUnread = os
  .route({
    method: 'PUT',
    path: '/notifications/{idNotification}/unread',
    tags: ['notification'],
    summary: 'updateNotificationsUnreadByIdNotification()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idNotification: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationField = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/{field}',
    tags: ['notification'],
    summary: 'getNotificationsByIdNotificationByField()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idNotification: z.string(), field: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
