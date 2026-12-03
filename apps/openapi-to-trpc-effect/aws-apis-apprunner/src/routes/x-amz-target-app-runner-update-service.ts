import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateServiceRequestSchema, UpdateServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerUpdateServiceRouter = t.router({
  postXAmzTargetAppRunnerUpdateService: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
