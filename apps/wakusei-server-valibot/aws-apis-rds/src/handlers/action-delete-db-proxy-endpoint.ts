import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBProxyEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBProxyEndpoint',
    description:
      "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBProxyEndpointName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      Action: v.literal('DeleteDBProxyEndpoint'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('DeleteDBProxyEndpoint'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
