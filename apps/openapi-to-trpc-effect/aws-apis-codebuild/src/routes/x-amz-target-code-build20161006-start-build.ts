import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartBuildInputSchema, StartBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006StartBuildRouter = t.router({
  postXAmzTargetCodeBuild20161006StartBuild: t.procedure
    .input(Schema.toStandardSchemaV1(StartBuildInputSchema))
    .output(Schema.toStandardSchemaV1(StartBuildOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
