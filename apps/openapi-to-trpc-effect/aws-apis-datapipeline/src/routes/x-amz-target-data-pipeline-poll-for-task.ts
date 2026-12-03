import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PollForTaskInputSchema, PollForTaskOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelinePollForTaskRouter = t.router({
  postXAmzTargetDataPipelinePollForTask: t.procedure
    .input(Schema.toStandardSchemaV1(PollForTaskInputSchema))
    .output(Schema.toStandardSchemaV1(PollForTaskOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
