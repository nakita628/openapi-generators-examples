import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateFileSystemAliasesRequestSchema,
  DisassociateFileSystemAliasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliasesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliases: t.procedure
    .input(DisassociateFileSystemAliasesRequestSchema)
    .output(DisassociateFileSystemAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
