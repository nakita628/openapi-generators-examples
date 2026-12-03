import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayPolicyTable',
    description: 'Creates a transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayId: z.string(),
      TagSpecifications: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGatewayPolicyTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayPolicyTable = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayPolicyTable',
    description: 'Creates a transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateTransitGatewayPolicyTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
