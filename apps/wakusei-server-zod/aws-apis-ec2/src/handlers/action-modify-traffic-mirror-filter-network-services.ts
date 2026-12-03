import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TrafficMirrorFilterId: z.string(),
      AddNetworkService: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TrafficMirrorNetworkServiceSchema, z.any())),
        )
        .exactOptional(),
      RemoveNetworkService: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TrafficMirrorNetworkServiceSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyTrafficMirrorFilterNetworkServices'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ModifyTrafficMirrorFilterNetworkServices'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
