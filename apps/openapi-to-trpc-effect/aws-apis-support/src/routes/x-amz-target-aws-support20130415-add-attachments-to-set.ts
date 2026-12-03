import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddAttachmentsToSetRequestSchema, AddAttachmentsToSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415AddAttachmentsToSetRouter = t.router({
  postXAmzTargetAWSSupport20130415AddAttachmentsToSet: t.procedure
    .input(Schema.toStandardSchemaV1(AddAttachmentsToSetRequestSchema))
    .output(Schema.toStandardSchemaV1(AddAttachmentsToSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
