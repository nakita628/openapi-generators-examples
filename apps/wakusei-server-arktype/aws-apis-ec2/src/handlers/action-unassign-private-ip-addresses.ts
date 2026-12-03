import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      NetworkInterfaceId: type('string'),
      'PrivateIpAddress?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Ipv4Prefix?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: type("'UnassignPrivateIpAddresses'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'UnassignPrivateIpAddresses'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
