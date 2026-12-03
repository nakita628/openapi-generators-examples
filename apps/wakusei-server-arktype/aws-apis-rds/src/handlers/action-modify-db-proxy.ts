import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema, UserAuthConfigSchema } from '../components'

export const getActionModifyDBProxy = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBProxy',
    description: 'Changes the settings for an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBProxyName: type('string'),
      'NewDBProxyName?': type('string'),
      'Auth?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(UserAuthConfigSchema).array(),
      ),
      'RequireTLS?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'IdleClientTimeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DebugLogging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'RoleArn?': type('string'),
      'SecurityGroups?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: type("'ModifyDBProxy'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBProxy = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBProxy',
    description: 'Changes the settings for an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyDBProxy'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
