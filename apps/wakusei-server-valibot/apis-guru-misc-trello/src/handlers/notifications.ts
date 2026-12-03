import { os } from '@orpc/server'
import * as v from 'valibot'

export const postNotificationsAllRead = os
  .route({
    method: 'POST',
    path: '/notifications/all/read',
    tags: ['notification'],
    summary: 'addNotificationsAllRead()',
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string(), token: v.string() }))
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
    v.object({
      idNotification: v.string(),
      display: v.optional(v.string()),
      entities: v.optional(v.string()),
      fields: v.optional(v.optional(v.string(), 'all')),
      memberCreator: v.optional(v.string()),
      memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      board: v.optional(v.string()),
      board_fields: v.optional(v.optional(v.string(), 'name')),
      list: v.optional(v.string()),
      card: v.optional(v.string()),
      card_fields: v.optional(v.optional(v.string(), 'name')),
      organization: v.optional(v.string()),
      organization_fields: v.optional(v.optional(v.string(), 'displayName')),
      member: v.optional(v.string()),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idNotification: v.string(),
      key: v.string(),
      token: v.string(),
      unread: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idNotification: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({ idNotification: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
    v.object({
      idNotification: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({ idNotification: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
  .input(v.object({ idNotification: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationEntities = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/entities',
    tags: ['notification'],
    summary: 'getNotificationsEntitiesByIdNotification()',
    successDescription: 'Success',
  })
  .input(v.object({ idNotification: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idNotification: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({ idNotification: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
    v.object({
      idNotification: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({ idNotification: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
    v.object({
      idNotification: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({ idNotification: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
    v.object({
      idNotification: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({ idNotification: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
    v.object({
      idNotification: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({ idNotification: v.string(), field: v.string(), key: v.string(), token: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
