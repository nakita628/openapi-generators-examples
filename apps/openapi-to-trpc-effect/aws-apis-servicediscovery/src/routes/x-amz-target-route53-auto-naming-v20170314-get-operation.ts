import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOperationRequestSchema, GetOperationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314GetOperationRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314GetOperation: t.procedure
    .input(Schema.toStandardSchemaV1(GetOperationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
