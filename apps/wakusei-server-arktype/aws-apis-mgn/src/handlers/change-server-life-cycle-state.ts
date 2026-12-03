import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
  SourceServerSchema,
} from '../components'

export const postChangeServerLifeCycleState = os
  .route({
    method: 'POST',
    path: '/ChangeServerLifeCycleState',
    description:
      'Allows the user to set the SourceServer.LifeCycle.state property for specific Source Server IDs to one of the following: READY_FOR_TEST or READY_FOR_CUTOVER. This command only works if the Source Server is already launchable (dataReplicationInfo.lagDuration is not null.)',
    successDescription: 'Success',
  })
  .input(
    type({
      lifeCycle: type({
        'state?': type(ChangeServerLifeCycleStateSourceServerLifecycleStateSchema).and(
          type('unknown').describe(
            'The request to change the source server migration lifecycle state.',
          ),
        ),
      }).describe('The request to change the source server migration lifecycle state.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe(
          'The request to change the source server migration lifecycle state by source server ID.',
        ),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
