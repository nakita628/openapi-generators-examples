import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTrafficMirrorSession = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTrafficMirrorSession',
    description: 'Deletes the specified Traffic Mirror session.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TrafficMirrorSessionId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTrafficMirrorSession'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTrafficMirrorSession = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTrafficMirrorSession',
    description: 'Deletes the specified Traffic Mirror session.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteTrafficMirrorSession'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
