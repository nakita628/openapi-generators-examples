import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchDeleteBuildsInputSchema, BatchDeleteBuildsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchDeleteBuildsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchDeleteBuilds: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteBuildsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteBuildsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
