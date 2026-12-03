import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

export const getActionDescribeClientVpnTargetNetworks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeClientVpnTargetNetworks',
    description: 'Describes the target networks associated with the specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      AssociationIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeClientVpnTargetNetworks'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeClientVpnTargetNetworks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeClientVpnTargetNetworks',
    description: 'Describes the target networks associated with the specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeClientVpnTargetNetworks'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
