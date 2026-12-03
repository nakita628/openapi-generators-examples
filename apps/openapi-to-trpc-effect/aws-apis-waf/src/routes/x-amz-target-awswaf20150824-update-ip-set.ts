import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateIPSetRequestSchema, UpdateIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateIPSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateIPSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateIPSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateIPSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
