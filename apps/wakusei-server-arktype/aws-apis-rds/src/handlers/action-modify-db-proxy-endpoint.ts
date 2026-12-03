import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifyDBProxyEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBProxyEndpoint',
    description: 'Changes the settings for an existing DB proxy endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBProxyEndpointName: type('string')
        .and(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'NewDBProxyEndpointName?': type('string')
        .and(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: type("'ModifyDBProxyEndpoint'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBProxyEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBProxyEndpoint',
    description: 'Changes the settings for an existing DB proxy endpoint.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyDBProxyEndpoint'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
