import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const streamsRouter = t.router({
  postStreams: t.procedure
    .input(
      v.object({
        callbackUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({ examples: ['https://tonys-server.com'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          subscriptionId: v.pipe(
            v.string(),
            v.description('this unique identifier allows management of the subscription'),
            v.metadata({ examples: ['2531329f-fb09-4ef7-887e-84e648214436'] }),
          ),
        }),
        v.description('subscription information'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
