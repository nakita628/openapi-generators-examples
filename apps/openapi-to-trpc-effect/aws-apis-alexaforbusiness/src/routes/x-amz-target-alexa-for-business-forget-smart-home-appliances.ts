import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ForgetSmartHomeAppliancesRequestSchema,
  ForgetSmartHomeAppliancesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessForgetSmartHomeAppliancesRouter = t.router({
  postXAmzTargetAlexaForBusinessForgetSmartHomeAppliances: t.procedure
    .input(Schema.toStandardSchemaV1(ForgetSmartHomeAppliancesRequestSchema))
    .output(Schema.toStandardSchemaV1(ForgetSmartHomeAppliancesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
