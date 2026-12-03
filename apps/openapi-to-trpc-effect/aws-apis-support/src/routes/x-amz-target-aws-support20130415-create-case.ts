import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateCaseRequestSchema, CreateCaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415CreateCaseRouter = t.router({
  postXAmzTargetAWSSupport20130415CreateCase: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCaseRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
