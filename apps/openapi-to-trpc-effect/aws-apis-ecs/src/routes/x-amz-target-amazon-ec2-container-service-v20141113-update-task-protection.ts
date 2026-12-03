import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateTaskProtectionRequestSchema,
  UpdateTaskProtectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskProtectionRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskProtection: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTaskProtectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTaskProtectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
