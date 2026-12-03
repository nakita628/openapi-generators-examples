import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionRevokeEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeEndpointAccess',
    description: 'Revokes access to a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ClusterIdentifier?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'Account?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'VpcIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'RevokeEndpointAccess'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRevokeEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=RevokeEndpointAccess',
    description: 'Revokes access to a cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RevokeEndpointAccess'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
