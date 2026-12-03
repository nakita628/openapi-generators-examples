import { initTRPC, TRPCError } from '@trpc/server'
import {
  SendContactMethodVerificationRequestSchema,
  SendContactMethodVerificationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128SendContactMethodVerificationRouter = t.router({
  postXAmzTargetLightsail20161128SendContactMethodVerification: t.procedure
    .input(SendContactMethodVerificationRequestSchema)
    .output(SendContactMethodVerificationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
