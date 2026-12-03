import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionTerminateEnvironment = os
  .route({
    method: 'GET',
    path: '/#Action=TerminateEnvironment',
    description: 'Terminates the specified environment.',
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentId?': type('string'),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'TerminateResources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ForceTerminate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'TerminateEnvironment'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionTerminateEnvironment = os
  .route({
    method: 'POST',
    path: '/#Action=TerminateEnvironment',
    description: 'Terminates the specified environment.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'TerminateEnvironment'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
