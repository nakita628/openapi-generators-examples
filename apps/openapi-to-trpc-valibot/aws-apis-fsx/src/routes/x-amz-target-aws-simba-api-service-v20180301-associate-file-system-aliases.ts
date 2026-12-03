import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateFileSystemAliasesRequestSchema,
  AssociateFileSystemAliasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliasesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliases: t.procedure
    .input(AssociateFileSystemAliasesRequestSchema)
    .output(AssociateFileSystemAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
