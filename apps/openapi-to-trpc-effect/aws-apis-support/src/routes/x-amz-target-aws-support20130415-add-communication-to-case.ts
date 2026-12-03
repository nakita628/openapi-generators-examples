import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddCommunicationToCaseRequestSchema,
  AddCommunicationToCaseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415AddCommunicationToCaseRouter = t.router({
  postXAmzTargetAWSSupport20130415AddCommunicationToCase: t.procedure
    .input(Schema.toStandardSchemaV1(AddCommunicationToCaseRequestSchema))
    .output(Schema.toStandardSchemaV1(AddCommunicationToCaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
