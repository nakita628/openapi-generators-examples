import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutLabelRequestSchema, PutLabelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutLabelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutLabel: t.procedure
    .input(Schema.toStandardSchemaV1(PutLabelRequestSchema))
    .output(Schema.toStandardSchemaV1(PutLabelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
