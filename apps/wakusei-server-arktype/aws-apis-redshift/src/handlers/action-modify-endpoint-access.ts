import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifyEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyEndpointAccess',
    description: 'Modifies a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      EndpointName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: type("'ModifyEndpointAccess'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyEndpointAccess',
    description: 'Modifies a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyEndpointAccess'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
