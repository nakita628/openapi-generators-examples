import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdateRole = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateRole',
    description: 'Updates the description or maximum session duration setting of a role.',
    successDescription: 'Success',
  })
  .input(
    type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'Description?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'MaxSessionDuration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 3600 & number.integer <= 43200'),
      Action: type("'UpdateRole'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateRole = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateRole',
    description: 'Updates the description or maximum session duration setting of a role.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'UpdateRole'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
