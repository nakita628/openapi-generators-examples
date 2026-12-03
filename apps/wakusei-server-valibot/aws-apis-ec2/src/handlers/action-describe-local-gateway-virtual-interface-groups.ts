import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, LocalGatewayVirtualInterfaceGroupIdSchema } from '../components'

export const getActionDescribeLocalGatewayVirtualInterfaceGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLocalGatewayVirtualInterfaceGroups',
    description: 'Describes the specified local gateway virtual interface groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LocalGatewayVirtualInterfaceGroupId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([LocalGatewayVirtualInterfaceGroupIdSchema, v.any()])),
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
          v.metadata({ type: 'integer', minimum: 5, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(1000),
        ),
      ),
      NextToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeLocalGatewayVirtualInterfaceGroups'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLocalGatewayVirtualInterfaceGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLocalGatewayVirtualInterfaceGroups',
    description: 'Describes the specified local gateway virtual interface groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeLocalGatewayVirtualInterfaceGroups'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
