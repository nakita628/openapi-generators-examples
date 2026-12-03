import { os } from '@orpc/server'
import * as v from 'valibot'
import { SourceServerIDSchema, StartTestResponseSchema, TagValueSchema } from '../components'

export const postStartTest = os
  .route({
    method: 'POST',
    path: '/StartTest',
    description:
      'Launches a Test Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartTest and changes the SourceServer.lifeCycle.state property to TESTING.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      sourceServerIDs: v.pipe(
        v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
        v.description('Start Test for Source Server IDs.'),
      ),
      tags: v.optional(
        v.pipe(v.record(v.string(), TagValueSchema), v.description('Start Test by Tags.')),
      ),
    }),
  )
  .output(StartTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
