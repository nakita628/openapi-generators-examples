import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLocationFsxOntapRequestSchema,
  DescribeLocationFsxOntapResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationFsxOntapRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationFsxOntap: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationFsxOntapRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationFsxOntapResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
