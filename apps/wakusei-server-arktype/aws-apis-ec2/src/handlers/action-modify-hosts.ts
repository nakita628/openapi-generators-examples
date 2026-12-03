import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'AutoPlacement?': type("'on' | 'off'"),
      HostId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(DedicatedHostIdSchema).and('unknown')).array(),
      ),
      'HostRecovery?': type("'on' | 'off'"),
      'InstanceType?': type('string'),
      'InstanceFamily?': type('string'),
      'HostMaintenance?': type("'on' | 'off'"),
      Action: type("'ModifyHosts'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'ModifyHosts'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
