import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetTaskStatusInputSchema, SetTaskStatusOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineSetTaskStatusRouter = t.router({
  postXAmzTargetDataPipelineSetTaskStatus: t.procedure
    .input(Schema.toStandardSchemaV1(SetTaskStatusInputSchema))
    .output(Schema.toStandardSchemaV1(SetTaskStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
