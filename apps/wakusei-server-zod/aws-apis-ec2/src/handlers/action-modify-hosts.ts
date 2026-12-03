import { os } from '@orpc/server'
import * as z from 'zod'
import { DedicatedHostIdSchema } from '../components'

export const getActionModifyHosts = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyHosts',
    description:
      '<p>Modify the auto-placement setting of a Dedicated Host. When auto-placement is enabled, any instances that you launch with a tenancy of <code>host</code> but without a specific host ID are placed onto any available Dedicated Host in your account that has auto-placement enabled. When auto-placement is disabled, you need to provide a host ID to have the instance launch onto a specific host. If no host ID is provided, the instance is launched onto a suitable host with auto-placement enabled.</p> <p>You can also use this API action to modify a Dedicated Host to support either multiple instance types in an instance family, or to support a specific instance type only.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoPlacement: z.enum(['on', 'off']).exactOptional(),
      HostId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(DedicatedHostIdSchema, z.any())),
      ),
      HostRecovery: z.enum(['on', 'off']).exactOptional(),
      InstanceType: z.string().exactOptional(),
      InstanceFamily: z.string().exactOptional(),
      HostMaintenance: z.enum(['on', 'off']).exactOptional(),
      Action: z.literal('ModifyHosts'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyHosts = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyHosts',
    description:
      '<p>Modify the auto-placement setting of a Dedicated Host. When auto-placement is enabled, any instances that you launch with a tenancy of <code>host</code> but without a specific host ID are placed onto any available Dedicated Host in your account that has auto-placement enabled. When auto-placement is disabled, you need to provide a host ID to have the instance launch onto a specific host. If no host ID is provided, the instance is launched onto a suitable host with auto-placement enabled.</p> <p>You can also use this API action to modify a Dedicated Host to support either multiple instance types in an instance family, or to support a specific instance type only.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyHosts'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
