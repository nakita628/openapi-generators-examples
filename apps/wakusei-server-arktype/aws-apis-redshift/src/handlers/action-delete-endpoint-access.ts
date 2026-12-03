import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEndpointAccess',
    description: 'Deletes a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      EndpointName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteEndpointAccess'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEndpointAccess',
    description: 'Deletes a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteEndpointAccess'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
