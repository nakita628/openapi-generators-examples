import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateNotebookInstanceInputSchema,
  UpdateNotebookInstanceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerUpdateNotebookInstance: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNotebookInstanceInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateNotebookInstanceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
