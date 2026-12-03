import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartNotebookInstanceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerStartNotebookInstance: t.procedure
    .input(Schema.toStandardSchemaV1(StartNotebookInstanceInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
