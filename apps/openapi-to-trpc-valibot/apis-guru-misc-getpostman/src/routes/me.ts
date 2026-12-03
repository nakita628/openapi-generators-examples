import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .output(
      v.partial(
        v.object({
          operations: v.array(
            v.partial(
              v.object({
                limit: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['mock_usage'] })),
                overage: v.pipe(v.number(), v.metadata({ examples: [0] })),
                usage: v.pipe(v.number(), v.metadata({ examples: [2382] })),
              }),
            ),
          ),
          user: v.partial(
            v.object({
              avatar: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6'],
                }),
              ),
              email: v.pipe(v.string(), v.metadata({ examples: ['janedoe@example.com'] })),
              fullName: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
              id: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
              isPublic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              username: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
