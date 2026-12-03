import { initTRPC, TRPCError } from '@trpc/server'
import { GetOnboardingUrlRequestSchema, GetOnboardingUrlResponseSchema } from '../components'

const t = initTRPC.create()

export const getOnboardingUrlRouter = t.router({
  postGetOnboardingUrl: t.procedure
    .input(GetOnboardingUrlRequestSchema)
    .output(GetOnboardingUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
