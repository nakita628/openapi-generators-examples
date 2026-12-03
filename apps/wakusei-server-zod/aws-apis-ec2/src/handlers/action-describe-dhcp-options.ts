import { os } from '@orpc/server'
import * as z from 'zod'
import { DhcpOptionsIdSchema, FilterSchema } from '../components'

export const getActionDescribeDhcpOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDhcpOptions',
    description:
      '<p>Describes one or more of your DHCP options sets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_DHCP_Options.html">DHCP options sets</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DhcpOptionsId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(DhcpOptionsIdSchema, z.any())),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      Action: z.literal('DescribeDhcpOptions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDhcpOptions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDhcpOptions',
    description:
      '<p>Describes one or more of your DHCP options sets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_DHCP_Options.html">DHCP options sets</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeDhcpOptions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
