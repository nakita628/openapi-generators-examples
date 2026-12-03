import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListWorkflowsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListWorkflowsRouter = t.router({
  postXAmzTargetTransferServiceListWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkflowsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
