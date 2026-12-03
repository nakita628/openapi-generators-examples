import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListStateMachineVersionsInputSchema,
  ListStateMachineVersionsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListStateMachineVersionsRouter = t.router({
  postXAmzTargetAWSStepFunctionsListStateMachineVersions: t.procedure
    .input(Schema.toStandardSchemaV1(ListStateMachineVersionsInputSchema))
    .output(Schema.toStandardSchemaV1(ListStateMachineVersionsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
