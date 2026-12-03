import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe('Start Cutover by Source Server IDs.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Start Cutover by Tags.'),
    }),
  )
  .output(StartCutoverResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
