import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeArtifactRequestSchema, DescribeArtifactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeArtifactRouter = t.router({
  postXAmzTargetSageMakerDescribeArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeArtifactRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeArtifactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
