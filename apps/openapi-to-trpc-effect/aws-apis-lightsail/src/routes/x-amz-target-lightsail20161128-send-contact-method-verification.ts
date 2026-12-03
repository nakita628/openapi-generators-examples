import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SendContactMethodVerificationRequestSchema,
  SendContactMethodVerificationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128SendContactMethodVerificationRouter = t.router({
  postXAmzTargetLightsail20161128SendContactMethodVerification: t.procedure
    .input(Schema.toStandardSchemaV1(SendContactMethodVerificationRequestSchema))
    .output(Schema.toStandardSchemaV1(SendContactMethodVerificationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
