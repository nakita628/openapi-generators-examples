import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetConnectionStatusRequestSchema, GetConnectionStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetConnectionStatusRouter = t.router({
  postXAmzTargetAmazonSSMGetConnectionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetConnectionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetConnectionStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
