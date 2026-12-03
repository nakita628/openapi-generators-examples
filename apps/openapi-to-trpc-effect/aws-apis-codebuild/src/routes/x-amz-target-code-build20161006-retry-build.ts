import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RetryBuildInputSchema, RetryBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006RetryBuildRouter = t.router({
  postXAmzTargetCodeBuild20161006RetryBuild: t.procedure
    .input(Schema.toStandardSchemaV1(RetryBuildInputSchema))
    .output(Schema.toStandardSchemaV1(RetryBuildOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
