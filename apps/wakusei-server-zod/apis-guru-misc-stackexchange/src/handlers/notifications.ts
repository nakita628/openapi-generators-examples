import { os } from '@orpc/server'
import * as z from 'zod'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    description:
      'Returns a user\'s notifications.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of notifications.\n',
  })
  .input(
    z.object({
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      callback: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsUnread = os
  .route({
    method: 'GET',
    path: '/notifications/unread',
    description:
      'Returns a user\'s unread notifications.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of notifications.\n',
  })
  .input(
    z.object({
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      callback: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
