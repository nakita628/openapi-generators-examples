import { os } from '@orpc/server'
import * as v from 'valibot'
import { TrafficMirrorSessionFieldSchema } from '../components'

export const getActionModifyTrafficMirrorSession = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTrafficMirrorSession',
    description: 'Modifies a Traffic Mirror session.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TrafficMirrorSessionId: v.string(),
      TrafficMirrorTargetId: v.optional(v.string()),
      TrafficMirrorFilterId: v.optional(v.string()),
      PacketLength: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      SessionNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      VirtualNetworkId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Description: v.optional(v.string()),
      RemoveField: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TrafficMirrorSessionFieldSchema),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyTrafficMirrorSession'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('ModifyTrafficMirrorSession'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
