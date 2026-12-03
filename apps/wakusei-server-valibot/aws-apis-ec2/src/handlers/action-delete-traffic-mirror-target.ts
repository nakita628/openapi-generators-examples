import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteTrafficMirrorTarget = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTrafficMirrorTarget',
    description:
      '<p>Deletes the specified Traffic Mirror target.</p> <p>You cannot delete a Traffic Mirror target that is in use by a Traffic Mirror session.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TrafficMirrorTargetId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteTrafficMirrorTarget'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTrafficMirrorTarget = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTrafficMirrorTarget',
    description:
      '<p>Deletes the specified Traffic Mirror target.</p> <p>You cannot delete a Traffic Mirror target that is in use by a Traffic Mirror session.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteTrafficMirrorTarget'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
