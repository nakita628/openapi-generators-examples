import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateIPSetRequestSchema, CreateIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateIPSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateIPSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIPSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateIPSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
