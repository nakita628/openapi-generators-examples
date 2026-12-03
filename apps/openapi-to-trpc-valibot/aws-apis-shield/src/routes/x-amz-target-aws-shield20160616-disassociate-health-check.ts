import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateHealthCheckRequestSchema,
  DisassociateHealthCheckResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisassociateHealthCheckRouter = t.router({
  postXAmzTargetAWSShield20160616DisassociateHealthCheck: t.procedure
    .input(DisassociateHealthCheckRequestSchema)
    .output(DisassociateHealthCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
