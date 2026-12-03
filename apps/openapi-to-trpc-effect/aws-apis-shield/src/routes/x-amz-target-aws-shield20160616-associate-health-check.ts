import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateHealthCheckRequestSchema,
  AssociateHealthCheckResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616AssociateHealthCheckRouter = t.router({
  postXAmzTargetAWSShield20160616AssociateHealthCheck: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateHealthCheckRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateHealthCheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
