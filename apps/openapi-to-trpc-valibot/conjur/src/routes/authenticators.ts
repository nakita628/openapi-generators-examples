import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const authenticatorsRouter = t.router({
  getAuthenticators: t.procedure
    .output(
      v.partial(
        v.object({
          installed: v.pipe(
            v.array(v.string()),
            v.description('The authenticators installed on the Conjur server'),
            v.metadata({ examples: [['authn']] }),
          ),
          configured: v.pipe(
            v.array(v.string()),
            v.description('The authenticators configured on the Conjur server'),
            v.metadata({ examples: [['authn']] }),
          ),
          enabled: v.pipe(
            v.array(v.string()),
            v.description('The authenticators enabled on the Conjur server'),
            v.metadata({ examples: [['authn']] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
