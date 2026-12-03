import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSecretRequestSchema, DescribeSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerDescribeSecretRouter = t.router({
  postXAmzTargetSecretsmanagerDescribeSecret: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSecretRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
