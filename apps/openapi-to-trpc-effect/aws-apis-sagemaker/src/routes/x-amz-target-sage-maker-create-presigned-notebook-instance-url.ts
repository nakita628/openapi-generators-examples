import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePresignedNotebookInstanceUrlInputSchema,
  CreatePresignedNotebookInstanceUrlOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreatePresignedNotebookInstanceUrlRouter = t.router({
  postXAmzTargetSageMakerCreatePresignedNotebookInstanceUrl: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePresignedNotebookInstanceUrlInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePresignedNotebookInstanceUrlOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
