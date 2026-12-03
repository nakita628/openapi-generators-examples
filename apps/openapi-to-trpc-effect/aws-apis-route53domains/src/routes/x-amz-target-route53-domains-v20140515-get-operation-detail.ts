import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOperationDetailRequestSchema, GetOperationDetailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515GetOperationDetailRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515GetOperationDetail: t.procedure
    .input(Schema.toStandardSchemaV1(GetOperationDetailRequestSchema))
    .output(Schema.toStandardSchemaV1(GetOperationDetailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
