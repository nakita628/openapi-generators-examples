import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionUnassignIpv6Addresses = os
  .route({
    method: 'GET',
    path: '/#Action=UnassignIpv6Addresses',
    description:
      'Unassigns one or more IPv6 addresses IPv4 Prefix Delegation prefixes from a network interface.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Ipv6Addresses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Ipv6Prefix: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      NetworkInterfaceId: z.string(),
      Action: z.literal('UnassignIpv6Addresses'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUnassignIpv6Addresses = os
  .route({
    method: 'POST',
    path: '/#Action=UnassignIpv6Addresses',
    description:
      'Unassigns one or more IPv6 addresses IPv4 Prefix Delegation prefixes from a network interface.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('UnassignIpv6Addresses'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
