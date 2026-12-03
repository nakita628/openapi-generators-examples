import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(
      v.partial(
        v.object({
          version: v.pipe(v.string(), v.metadata({ examples: ['v2.40.1'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['GoTrue'] })),
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['GoTrue is a user registration and authentication API'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
