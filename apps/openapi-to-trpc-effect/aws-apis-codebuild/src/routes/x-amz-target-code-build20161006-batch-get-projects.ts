import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetProjectsInputSchema, BatchGetProjectsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetProjectsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetProjects: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetProjectsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetProjectsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
