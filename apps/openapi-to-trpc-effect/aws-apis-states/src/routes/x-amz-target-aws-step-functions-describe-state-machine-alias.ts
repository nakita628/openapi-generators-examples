import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeStateMachineAliasInputSchema,
  DescribeStateMachineAliasOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeStateMachineAliasRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeStateMachineAlias: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStateMachineAliasInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeStateMachineAliasOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
