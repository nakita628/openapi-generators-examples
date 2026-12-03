import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe('Start Test for Source Server IDs.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Start Test by Tags.'),
    }),
  )
  .output(StartTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
