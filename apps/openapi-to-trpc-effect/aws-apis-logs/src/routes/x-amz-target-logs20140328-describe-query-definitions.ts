import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeQueryDefinitionsRequestSchema,
  DescribeQueryDefinitionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeQueryDefinitionsRouter = t.router({
  postXAmzTargetLogs20140328DescribeQueryDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeQueryDefinitionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeQueryDefinitionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
