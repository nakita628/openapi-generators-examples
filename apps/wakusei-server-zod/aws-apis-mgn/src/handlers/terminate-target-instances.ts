import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SourceServerIDSchema,
  TagValueSchema,
  TerminateTargetInstancesResponseSchema,
} from '../components'

export const postTerminateTargetInstances = os
  .route({
    method: 'POST',
    path: '/TerminateTargetInstances',
    description:
      'Starts a job that terminates specific launched EC2 Test and Cutover instances. This command will not work for any Source Server with a lifecycle.state of TESTING, CUTTING_OVER, or CUTOVER.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      sourceServerIDs: z
        .array(SourceServerIDSchema)
        .min(1)
        .max(200)
        .meta({ description: 'Terminate Target instance by Source Server IDs.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Terminate Target instance by Tags.' })
        .exactOptional(),
    }),
  )
  .output(TerminateTargetInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
