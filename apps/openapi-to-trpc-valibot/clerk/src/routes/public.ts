import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicInterstitial: t.procedure
    .input(
      v.partial(
        v.object({
          frontendApi: v.string(),
          frontend_api: v.string(),
          publishable_key: v.string(),
          proxy_url: v.string(),
          domain: v.string(),
          sign_in_url: v.string(),
          use_domain_for_script: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
