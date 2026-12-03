import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopBuildInputSchema, StopBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006StopBuildRouter = t.router({
  postXAmzTargetCodeBuild20161006StopBuild: t.procedure
    .input(Schema.toStandardSchemaV1(StopBuildInputSchema))
    .output(Schema.toStandardSchemaV1(StopBuildOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
