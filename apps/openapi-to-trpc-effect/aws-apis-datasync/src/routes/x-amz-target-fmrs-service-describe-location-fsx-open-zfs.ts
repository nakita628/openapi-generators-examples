import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLocationFsxOpenZfsRequestSchema,
  DescribeLocationFsxOpenZfsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationFsxOpenZfsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationFsxOpenZfs: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationFsxOpenZfsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationFsxOpenZfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
