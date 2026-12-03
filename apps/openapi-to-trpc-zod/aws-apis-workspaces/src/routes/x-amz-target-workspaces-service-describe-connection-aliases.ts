import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeConnectionAliasesRequestSchema,
  DescribeConnectionAliasesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeConnectionAliasesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeConnectionAliases: t.procedure
    .input(DescribeConnectionAliasesRequestSchema)
    .output(DescribeConnectionAliasesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
