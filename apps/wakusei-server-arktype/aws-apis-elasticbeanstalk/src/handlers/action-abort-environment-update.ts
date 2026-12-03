import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAbortEnvironmentUpdate = os
  .route({
    method: 'GET',
    path: '/#Action=AbortEnvironmentUpdate',
    description:
      'Cancels in-progress environment configuration update or application version deployment.',
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentId?': type('string'),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: type("'AbortEnvironmentUpdate'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAbortEnvironmentUpdate = os
  .route({
    method: 'POST',
    path: '/#Action=AbortEnvironmentUpdate',
    description:
      'Cancels in-progress environment configuration update or application version deployment.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AbortEnvironmentUpdate'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
