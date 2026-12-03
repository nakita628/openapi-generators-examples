import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteStateMachineVersionInputSchema,
  DeleteStateMachineVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDeleteStateMachineVersionRouter = t.router({
  postXAmzTargetAWSStepFunctionsDeleteStateMachineVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStateMachineVersionInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteStateMachineVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
