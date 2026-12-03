import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInbox = os
  .route({
    method: 'GET',
    path: '/inbox',
    description:
      'Returns a user\'s inbox.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of inbox items.\n',
  })
  .input(
    type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': type('string'),
      'callback?': type('string'),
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
    type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': type('string'),
      'callback?': type('string'),
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
