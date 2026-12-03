import { os } from '@orpc/server'
import * as v from 'valibot'
import { VpcEndpointIdSchema } from '../components'

export const getActionDeleteVpcEndpoints = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpcEndpoints',
    description:
      '<p>Deletes the specified VPC endpoints.</p> <p>When you delete a gateway endpoint, we delete the endpoint routes in the route tables for the endpoint.</p> <p>When you delete a Gateway Load Balancer endpoint, we delete its endpoint network interfaces. You can only delete Gateway Load Balancer endpoints when the routes that are associated with the endpoint are deleted.</p> <p>When you delete an interface endpoint, we delete its endpoint network interfaces.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      VpcEndpointId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([VpcEndpointIdSchema, v.any()])),
      ),
      Action: v.literal('DeleteVpcEndpoints'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVpcEndpoints = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVpcEndpoints',
    description:
      '<p>Deletes the specified VPC endpoints.</p> <p>When you delete a gateway endpoint, we delete the endpoint routes in the route tables for the endpoint.</p> <p>When you delete a Gateway Load Balancer endpoint, we delete its endpoint network interfaces. You can only delete Gateway Load Balancer endpoints when the routes that are associated with the endpoint are deleted.</p> <p>When you delete an interface endpoint, we delete its endpoint network interfaces.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteVpcEndpoints'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
