import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      sourceServerIDs: v.pipe(
        v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
        v.description('Terminate Target instance by Source Server IDs.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Terminate Target instance by Tags.'),
        ),
      ),
    }),
  )
  .output(TerminateTargetInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
