import { os } from '@orpc/server'
import { type } from 'arktype'

export const postNotificationsAllRead = os
  .route({
    method: 'POST',
    path: '/notifications/all/read',
    tags: ['notification'],
    summary: 'addNotificationsAllRead()',
    successDescription: 'Success',
  })
  .input(type({ key: type('string'), token: type('string') }))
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
    type({
      idNotification: type('string'),
      'display?': type('string'),
      'entities?': type('string'),
      'fields?': type('string'),
      'memberCreator?': type('string'),
      'memberCreator_fields?': type('string'),
      'board?': type('string'),
      'board_fields?': type('string'),
      'list?': type('string'),
      'card?': type('string'),
      'card_fields?': type('string'),
      'organization?': type('string'),
      'organization_fields?': type('string'),
      'member?': type('string'),
      'member_fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idNotification: type('string'),
      key: type('string'),
      token: type('string'),
      'unread?': type('string').describe(' true or false'),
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
    type({
      idNotification: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idNotification: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idNotification: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idNotification: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
  .input(type({ idNotification: type('string'), key: type('string'), token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsIdNotificationEntities = os
  .route({
    method: 'GET',
    path: '/notifications/{idNotification}/entities',
    tags: ['notification'],
    summary: 'getNotificationsEntitiesByIdNotification()',
    successDescription: 'Success',
  })
  .input(type({ idNotification: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idNotification: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idNotification: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idNotification: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idNotification: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idNotification: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idNotification: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idNotification: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idNotification: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idNotification: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idNotification: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
