import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopNotebookInstanceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerStopNotebookInstance: t.procedure
    .input(Schema.toStandardSchemaV1(StopNotebookInstanceInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
