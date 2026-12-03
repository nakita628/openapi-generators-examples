import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeConnectionAliasesRequestSchema,
  DescribeConnectionAliasesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeConnectionAliasesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeConnectionAliases: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConnectionAliasesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConnectionAliasesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
