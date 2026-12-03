import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TrafficMirrorFilterId: v.string(),
      AddNetworkService: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TrafficMirrorNetworkServiceSchema, v.any()])),
        ),
      ),
      RemoveNetworkService: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TrafficMirrorNetworkServiceSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyTrafficMirrorFilterNetworkServices'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ModifyTrafficMirrorFilterNetworkServices'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
