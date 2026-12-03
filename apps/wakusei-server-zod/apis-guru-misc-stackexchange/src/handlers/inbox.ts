import { os } from '@orpc/server'
import * as z from 'zod'

export const getInbox = os
  .route({
    method: 'GET',
    path: '/inbox',
    description:
      'Returns a user\'s inbox.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of inbox items.\n',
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

export const getInboxUnread = os
  .route({
    method: 'GET',
    path: '/inbox/unread',
    description:
      'Returns the unread items in a user\'s inbox.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of inbox items.\n',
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
      since: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
