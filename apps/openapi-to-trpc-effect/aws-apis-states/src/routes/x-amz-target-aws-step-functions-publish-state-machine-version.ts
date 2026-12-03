import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PublishStateMachineVersionInputSchema,
  PublishStateMachineVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsPublishStateMachineVersionRouter = t.router({
  postXAmzTargetAWSStepFunctionsPublishStateMachineVersion: t.procedure
    .input(Schema.toStandardSchemaV1(PublishStateMachineVersionInputSchema))
    .output(Schema.toStandardSchemaV1(PublishStateMachineVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
