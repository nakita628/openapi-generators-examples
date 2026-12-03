import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Ipv6Addresses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Ipv6Prefix?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      NetworkInterfaceId: type('string'),
      Action: type("'UnassignIpv6Addresses'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'UnassignIpv6Addresses'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
