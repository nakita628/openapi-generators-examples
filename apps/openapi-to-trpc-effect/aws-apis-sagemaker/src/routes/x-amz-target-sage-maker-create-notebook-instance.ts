import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateNotebookInstanceInputSchema,
  CreateNotebookInstanceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerCreateNotebookInstance: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNotebookInstanceInputSchema))
    .output(Schema.toStandardSchemaV1(CreateNotebookInstanceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
