import { os } from '@orpc/server'
import { type } from 'arktype'
import { TrafficMirrorNetworkServiceSchema } from '../components'

export const getActionModifyTrafficMirrorFilterNetworkServices = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTrafficMirrorFilterNetworkServices',
    description:
      '<p>Allows or restricts mirroring network services.</p> <p> By default, Amazon DNS network services are not eligible for Traffic Mirror. Use <code>AddNetworkServices</code> to add network services to a Traffic Mirror filter. When a network service is added to the Traffic Mirror filter, all traffic related to that network service will be mirrored. When you no longer want to mirror network services, use <code>RemoveNetworkServices</code> to remove the network services from the Traffic Mirror filter. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficMirrorFilterId: type('string'),
      'AddNetworkService?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TrafficMirrorNetworkServiceSchema).and('unknown')).array(),
      ),
      'RemoveNetworkService?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TrafficMirrorNetworkServiceSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyTrafficMirrorFilterNetworkServices'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTrafficMirrorFilterNetworkServices = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTrafficMirrorFilterNetworkServices',
    description:
      '<p>Allows or restricts mirroring network services.</p> <p> By default, Amazon DNS network services are not eligible for Traffic Mirror. Use <code>AddNetworkServices</code> to add network services to a Traffic Mirror filter. When a network service is added to the Traffic Mirror filter, all traffic related to that network service will be mirrored. When you no longer want to mirror network services, use <code>RemoveNetworkServices</code> to remove the network services from the Traffic Mirror filter. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'ModifyTrafficMirrorFilterNetworkServices'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
