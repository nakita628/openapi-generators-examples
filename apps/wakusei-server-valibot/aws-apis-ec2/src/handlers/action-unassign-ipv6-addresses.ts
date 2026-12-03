import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Ipv6Addresses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Ipv6Prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      NetworkInterfaceId: v.string(),
      Action: v.literal('UnassignIpv6Addresses'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('UnassignIpv6Addresses'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
