import { initTRPC, TRPCError } from '@trpc/server'
import {
  IsOnboardingSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const setupRouter = t.router({
  getSetup: t.procedure.output(IsOnboardingSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSetup: t.procedure
    .input(OnboardingRequestSchema)
    .output(OnboardingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupUser: t.procedure
    .input(OnboardingRequestSchema)
    .output(OnboardingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
