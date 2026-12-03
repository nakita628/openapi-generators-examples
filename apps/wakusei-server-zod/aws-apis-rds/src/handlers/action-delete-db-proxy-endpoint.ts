import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBProxyEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBProxyEndpoint',
    description:
      "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyEndpointName: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .min(1)
        .max(63),
      Action: z.literal('DeleteDBProxyEndpoint'),
      Version: z.literal('2014-10-31'),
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
  .input(z.object({ Action: z.literal('DeleteDBProxyEndpoint'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
