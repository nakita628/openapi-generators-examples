import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeClientVpnAuthorizationRules = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeClientVpnAuthorizationRules',
    description: 'Describes the authorization rules for a specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      Action: z.literal('DescribeClientVpnAuthorizationRules'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeClientVpnAuthorizationRules = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeClientVpnAuthorizationRules',
    description: 'Describes the authorization rules for a specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeClientVpnAuthorizationRules'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
