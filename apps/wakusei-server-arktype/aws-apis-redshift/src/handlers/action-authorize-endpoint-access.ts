import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionAuthorizeEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeEndpointAccess',
    description: 'Grants access to a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ClusterIdentifier?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Account: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'VpcIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: type("'AuthorizeEndpointAccess'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAuthorizeEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=AuthorizeEndpointAccess',
    description: 'Grants access to a cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AuthorizeEndpointAccess'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
