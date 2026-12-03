import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      lifeCycle: z
        .object({
          state: z
            .intersection(
              ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
              z
                .any()
                .meta({
                  description: 'The request to change the source server migration lifecycle state.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The request to change the source server migration lifecycle state.',
        }),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({
          description:
            'The request to change the source server migration lifecycle state by source server ID.',
        }),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
