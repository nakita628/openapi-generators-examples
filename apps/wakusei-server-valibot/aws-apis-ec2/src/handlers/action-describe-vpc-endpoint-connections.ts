import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const getActionDescribeVpcEndpointConnections = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcEndpointConnections',
    description:
      'Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints that are pending your acceptance.',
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
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeVpcEndpointConnections'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVpcEndpointConnections = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVpcEndpointConnections',
    description:
      'Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints that are pending your acceptance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeVpcEndpointConnections'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
