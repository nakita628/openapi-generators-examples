import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetBuildsInputSchema, BatchGetBuildsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetBuildsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetBuilds: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetBuildsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetBuildsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
