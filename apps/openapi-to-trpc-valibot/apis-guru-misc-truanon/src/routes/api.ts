import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiGetProfile: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['{{your-member-id}}'] })),
          service: v.pipe(v.string(), v.metadata({ examples: ['{{service-identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequestToken: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['{{your-member-id}}'] })),
          service: v.pipe(v.string(), v.metadata({ examples: ['{{service-identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
