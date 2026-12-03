import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListStateMachinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListStateMachinesRouter = t.router({
  postXAmzTargetAWSStepFunctionsListStateMachines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStateMachinesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
