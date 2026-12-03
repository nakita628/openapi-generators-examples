import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const authConfigRouter = t.router({
  postAuthConfig: t.procedure
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['Acme Inc'] })),
              hostname: v.pipe(v.string(), v.metadata({ examples: ['acme-inc.getoutline.com'] })),
              services: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.metadata({ examples: ['slack'] })),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Slack'] })),
                    authUrl: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['https://acme-inc.getoutline.com/auth/slack'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
