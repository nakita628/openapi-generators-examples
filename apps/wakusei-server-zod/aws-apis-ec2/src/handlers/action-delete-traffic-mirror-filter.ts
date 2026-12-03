import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTrafficMirrorFilter = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTrafficMirrorFilter',
    description:
      '<p>Deletes the specified Traffic Mirror filter.</p> <p>You cannot delete a Traffic Mirror filter that is in use by a Traffic Mirror session.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TrafficMirrorFilterId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTrafficMirrorFilter'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTrafficMirrorFilter = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTrafficMirrorFilter',
    description:
      '<p>Deletes the specified Traffic Mirror filter.</p> <p>You cannot delete a Traffic Mirror filter that is in use by a Traffic Mirror session.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteTrafficMirrorFilter'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
