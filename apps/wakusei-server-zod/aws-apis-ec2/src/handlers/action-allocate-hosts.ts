import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      AutoPlacement: z.enum(['on', 'off']).exactOptional(),
      AvailabilityZone: z.string(),
      ClientToken: z.string().exactOptional(),
      InstanceType: z.string().exactOptional(),
      InstanceFamily: z.string().exactOptional(),
      Quantity: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      HostRecovery: z.enum(['on', 'off']).exactOptional(),
      OutpostArn: z.string().exactOptional(),
      HostMaintenance: z.enum(['on', 'off']).exactOptional(),
      Action: z.literal('AllocateHosts'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('AllocateHosts'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
