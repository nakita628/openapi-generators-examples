import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNotificationsPubkey = os
  .route({
    method: 'GET',
    path: '/notifications/pubkey',
    tags: ['Notifications'],
    summary: 'Get VAPID public key',
    description:
      '**Access:** Any authenticated user.\n\nGets the VAPID public key for the notifications.\n    Returns the public key or an error if notifications are not enabled.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsRegister = os
  .route({
    method: 'POST',
    path: '/notifications/register',
    tags: ['Notifications'],
    summary: 'Register notifications',
    description:
      '**Access:** Any authenticated user.\n\nRegisters a notifications subscription.\n    Returns a success message or an error if the subscription is not provided.',
    successDescription: 'Successful Response',
  })
  .input(v.any())
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
