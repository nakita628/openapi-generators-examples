import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeQueryDefinitionsRequestSchema,
  DescribeQueryDefinitionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeQueryDefinitionsRouter = t.router({
  postXAmzTargetLogs20140328DescribeQueryDefinitions: t.procedure
    .input(DescribeQueryDefinitionsRequestSchema)
    .output(DescribeQueryDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
