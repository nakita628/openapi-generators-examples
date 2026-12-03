import { os } from '@orpc/server'
import * as z from 'zod'
import { TrafficMirrorSessionFieldSchema } from '../components'

export const getActionModifyTrafficMirrorSession = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTrafficMirrorSession',
    description: 'Modifies a Traffic Mirror session.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TrafficMirrorSessionId: z.string(),
      TrafficMirrorTargetId: z.string().exactOptional(),
      TrafficMirrorFilterId: z.string().exactOptional(),
      PacketLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      SessionNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      VirtualNetworkId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Description: z.string().exactOptional(),
      RemoveField: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TrafficMirrorSessionFieldSchema),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyTrafficMirrorSession'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTrafficMirrorSession = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTrafficMirrorSession',
    description: 'Modifies a Traffic Mirror session.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyTrafficMirrorSession'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
