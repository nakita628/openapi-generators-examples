import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
  SourceServerSchema,
} from '../components'

const t = initTRPC.create()

export const ChangeServerLifeCycleStateRouter = t.router({
  postChangeServerLifeCycleState: t.procedure
    .input(
      v.object({
        lifeCycle: v.pipe(
          v.partial(
            v.object({
              state: v.intersect([
                ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The request to change the source server migration lifecycle state.',
                  ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
