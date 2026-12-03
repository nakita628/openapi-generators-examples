import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddCommunicationToCaseRequestSchema,
  AddCommunicationToCaseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415AddCommunicationToCaseRouter = t.router({
  postXAmzTargetAWSSupport20130415AddCommunicationToCase: t.procedure
    .input(AddCommunicationToCaseRequestSchema)
    .output(AddCommunicationToCaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
