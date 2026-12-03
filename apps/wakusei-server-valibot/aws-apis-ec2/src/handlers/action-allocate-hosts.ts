import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AutoPlacement: v.optional(v.picklist(['on', 'off'])),
      AvailabilityZone: v.string(),
      ClientToken: v.optional(v.string()),
      InstanceType: v.optional(v.string()),
      InstanceFamily: v.optional(v.string()),
      Quantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      HostRecovery: v.optional(v.picklist(['on', 'off'])),
      OutpostArn: v.optional(v.string()),
      HostMaintenance: v.optional(v.picklist(['on', 'off'])),
      Action: v.literal('AllocateHosts'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('AllocateHosts'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
