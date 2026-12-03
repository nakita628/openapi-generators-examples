import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActivityTypeDetailSchema, DescribeActivityTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDescribeActivityTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDescribeActivityType: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeActivityTypeInputSchema))
    .output(Schema.toStandardSchemaV1(ActivityTypeDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
