import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAppInstanceUsersResponseSchema } from '../components'

export const getAppInstanceUsersAppInstanceArn = os
  .route({
    method: 'GET',
    path: '/app-instance-users#app-instance-arn',
    description:
      'List all <code>AppInstanceUsers</code> created under a single <code>AppInstance</code>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'app-instance-arn': type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'next-token?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListAppInstanceUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
