import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooks: t.procedure
    .input(
      v.partial(
        v.object({
          workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] })),
          webhook: v.partial(
            v.object({
              collection: v.pipe(v.string(), v.metadata({ examples: ['{{collection_id}}'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['{{webhook_name}}'] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
