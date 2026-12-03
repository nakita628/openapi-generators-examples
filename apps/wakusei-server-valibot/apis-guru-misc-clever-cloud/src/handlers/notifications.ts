import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNotificationsEmailhooksOwnerId = os
  .route({
    method: 'GET',
    path: '/notifications/emailhooks/{ownerId}',
    tags: ['all'],
    description: 'list created e-mail hooks',
  })
  .input(v.object({ ownerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsEmailhooksOwnerId = os
  .route({
    method: 'POST',
    path: '/notifications/emailhooks/{ownerId}',
    tags: ['all'],
    description: 'create a hook for e-mail notifications',
    successStatus: 201,
  })
  .input(v.object({ ownerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsEmailhooksOwnerIdId = os
  .route({
    method: 'PUT',
    path: '/notifications/emailhooks/{ownerId}/:id',
    tags: ['all'],
    description: 'edit an e-mail hook',
  })
  .input(v.object({ ownerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationsEmailhooksOwnerIdId = os
  .route({
    method: 'DELETE',
    path: '/notifications/emailhooks/{ownerId}/:id',
    tags: ['all'],
    description: 'delete an e-mail hook',
    successStatus: 204,
  })
  .input(v.object({ ownerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsInfoEvents = os
  .route({
    method: 'GET',
    path: '/notifications/info/events',
    tags: ['all', 'events'],
    description: 'list available events',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsInfoWebhookformats = os
  .route({
    method: 'GET',
    path: '/notifications/info/webhookformats',
    tags: ['all'],
    description: 'list available webhook formats',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsWebhooksOwnerId = os
  .route({
    method: 'GET',
    path: '/notifications/webhooks/{ownerId}',
    tags: ['all'],
    description: 'list created hooks',
  })
  .input(v.object({ ownerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsWebhooksOwnerId = os
  .route({
    method: 'POST',
    path: '/notifications/webhooks/{ownerId}',
    tags: ['all'],
    description: 'create a hook for notifications',
    successStatus: 201,
  })
  .input(v.object({ ownerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsWebhooksOwnerIdId = os
  .route({
    method: 'PUT',
    path: '/notifications/webhooks/{ownerId}/:id',
    tags: ['all'],
    description: 'edit a hook',
  })
  .input(v.object({ ownerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationsWebhooksOwnerIdId = os
  .route({
    method: 'DELETE',
    path: '/notifications/webhooks/{ownerId}/:id',
    tags: ['all'],
    description: 'delete a hook',
    successStatus: 204,
  })
  .input(v.object({ ownerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
