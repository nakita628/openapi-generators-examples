import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLocationS3RequestSchema, DescribeLocationS3ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationS3Router = t.router({
  postXAmzTargetFmrsServiceDescribeLocationS3: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationS3RequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationS3ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
