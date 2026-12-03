import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateHealthCheckRequestSchema,
  DisassociateHealthCheckResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisassociateHealthCheckRouter = t.router({
  postXAmzTargetAWSShield20160616DisassociateHealthCheck: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateHealthCheckRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateHealthCheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
