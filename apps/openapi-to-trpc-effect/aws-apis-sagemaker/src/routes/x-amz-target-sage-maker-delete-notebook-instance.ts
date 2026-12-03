import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNotebookInstanceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerDeleteNotebookInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNotebookInstanceInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
