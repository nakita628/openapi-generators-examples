import { initTRPC, TRPCError } from '@trpc/server'
import {
  ForgetSmartHomeAppliancesRequestSchema,
  ForgetSmartHomeAppliancesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessForgetSmartHomeAppliancesRouter = t.router({
  postXAmzTargetAlexaForBusinessForgetSmartHomeAppliances: t.procedure
    .input(ForgetSmartHomeAppliancesRequestSchema)
    .output(ForgetSmartHomeAppliancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
