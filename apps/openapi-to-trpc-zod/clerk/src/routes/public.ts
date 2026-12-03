import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicInterstitial: t.procedure
    .input(
      z.object({
        frontendApi: z.string().exactOptional(),
        frontend_api: z.string().exactOptional(),
        publishable_key: z.string().exactOptional(),
        proxy_url: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        sign_in_url: z.string().exactOptional(),
        use_domain_for_script: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
