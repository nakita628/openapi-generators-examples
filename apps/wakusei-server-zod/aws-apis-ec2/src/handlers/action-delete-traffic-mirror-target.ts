import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTrafficMirrorTarget = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTrafficMirrorTarget',
    description:
      '<p>Deletes the specified Traffic Mirror target.</p> <p>You cannot delete a Traffic Mirror target that is in use by a Traffic Mirror session.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TrafficMirrorTargetId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTrafficMirrorTarget'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('DeleteTrafficMirrorTarget'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
