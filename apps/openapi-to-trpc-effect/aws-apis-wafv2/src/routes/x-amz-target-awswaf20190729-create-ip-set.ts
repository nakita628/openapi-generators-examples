import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateIPSetRequestSchema, CreateIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CreateIPSetRouter = t.router({
  postXAmzTargetAWSWAF20190729CreateIPSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIPSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateIPSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
