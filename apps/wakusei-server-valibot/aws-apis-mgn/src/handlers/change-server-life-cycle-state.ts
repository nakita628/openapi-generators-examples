import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      lifeCycle: v.pipe(
        v.partial(
          v.object({
            state: v.intersect([
              ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
              v.pipe(
                v.any(),
                v.description('The request to change the source server migration lifecycle state.'),
              ),
            ]),
          }),
        ),
        v.description('The request to change the source server migration lifecycle state.'),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description(
          'The request to change the source server migration lifecycle state by source server ID.',
        ),
      ),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
