import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const environmentVariablesRouter = t.router({
  getEnvironmentVariables: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the environment variable'),
              v.metadata({ examples: ['MY_SECRET_KEY'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('The value of the environment variable'),
              v.metadata({ examples: ['SK_373892NSHFNCOWFO...'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
