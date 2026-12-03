import { os } from '@orpc/server'
import * as v from 'valibot'
import { SourceServerIDSchema, StartCutoverResponseSchema, TagValueSchema } from '../components'

export const postStartCutover = os
  .route({
    method: 'POST',
    path: '/StartCutover',
    description:
      'Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to CUTTING_OVER.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      sourceServerIDs: v.pipe(
        v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
        v.description('Start Cutover by Source Server IDs.'),
      ),
      tags: v.optional(
        v.pipe(v.record(v.string(), TagValueSchema), v.description('Start Cutover by Tags.')),
      ),
    }),
  )
  .output(StartCutoverResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
