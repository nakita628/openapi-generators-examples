import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTrafficMirrorFilterRule = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTrafficMirrorFilterRule',
    description: 'Deletes the specified Traffic Mirror rule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TrafficMirrorFilterRuleId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTrafficMirrorFilterRule'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTrafficMirrorFilterRule = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTrafficMirrorFilterRule',
    description: 'Deletes the specified Traffic Mirror rule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteTrafficMirrorFilterRule'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
