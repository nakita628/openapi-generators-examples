import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
  SourceServerSchema,
} from '../components'

const t = initTRPC.create()

export const ChangeServerLifeCycleStateRouter = t.router({
  postChangeServerLifeCycleState: t.procedure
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
                    description:
                      'The request to change the source server migration lifecycle state.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
