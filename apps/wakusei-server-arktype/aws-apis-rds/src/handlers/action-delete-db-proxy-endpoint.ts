import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDBProxyEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBProxyEndpoint',
    description:
      "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
    successDescription: 'Success',
  })
  .input(
    type({
      DBProxyEndpointName: type('string')
        .and(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      Action: type("'DeleteDBProxyEndpoint'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBProxyEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBProxyEndpoint',
    description:
      "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteDBProxyEndpoint'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
