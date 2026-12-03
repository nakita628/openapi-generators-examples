import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRestartAppServer = os
  .route({
    method: 'GET',
    path: '/#Action=RestartAppServer',
    description:
      'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentId?': type('string'),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: type("'RestartAppServer'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestartAppServer = os
  .route({
    method: 'POST',
    path: '/#Action=RestartAppServer',
    description:
      'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RestartAppServer'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
