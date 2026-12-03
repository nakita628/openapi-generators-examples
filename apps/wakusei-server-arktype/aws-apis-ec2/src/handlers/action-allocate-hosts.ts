import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionAllocateHosts = os
  .route({
    method: 'GET',
    path: '/#Action=AllocateHosts',
    description:
      'Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type or instance family, the Availability Zone in which to allocate the host, and the number of hosts to allocate.',
    successDescription: 'Success',
  })
  .input(
    type({
      'AutoPlacement?': type("'on' | 'off'"),
      AvailabilityZone: type('string'),
      'ClientToken?': type('string'),
      'InstanceType?': type('string'),
      'InstanceFamily?': type('string'),
      Quantity: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'HostRecovery?': type("'on' | 'off'"),
      'OutpostArn?': type('string'),
      'HostMaintenance?': type("'on' | 'off'"),
      Action: type("'AllocateHosts'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAllocateHosts = os
  .route({
    method: 'POST',
    path: '/#Action=AllocateHosts',
    description:
      'Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type or instance family, the Availability Zone in which to allocate the host, and the number of hosts to allocate.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AllocateHosts'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
