import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionUnassignPrivateIpAddresses = os
  .route({
    method: 'GET',
    path: '/#Action=UnassignPrivateIpAddresses',
    description:
      'Unassigns one or more secondary private IP addresses, or IPv4 Prefix Delegation prefixes from a network interface.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInterfaceId: z.string(),
      PrivateIpAddress: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Ipv4Prefix: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('UnassignPrivateIpAddresses'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUnassignPrivateIpAddresses = os
  .route({
    method: 'POST',
    path: '/#Action=UnassignPrivateIpAddresses',
    description:
      'Unassigns one or more secondary private IP addresses, or IPv4 Prefix Delegation prefixes from a network interface.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('UnassignPrivateIpAddresses'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
