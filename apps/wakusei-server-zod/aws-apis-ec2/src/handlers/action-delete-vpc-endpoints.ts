import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      VpcEndpointId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(VpcEndpointIdSchema, z.any())),
      ),
      Action: z.literal('DeleteVpcEndpoints'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeleteVpcEndpoints'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
