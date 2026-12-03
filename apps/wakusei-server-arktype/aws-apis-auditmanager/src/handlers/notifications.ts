import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListNotificationsResponseSchema } from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    description: ' Returns a list of all Audit Manager notifications. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    }),
  )
  .output(ListNotificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
