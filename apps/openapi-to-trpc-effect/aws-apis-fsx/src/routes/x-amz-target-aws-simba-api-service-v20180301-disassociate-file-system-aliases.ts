import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateFileSystemAliasesRequestSchema,
  DisassociateFileSystemAliasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliasesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliases: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateFileSystemAliasesRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateFileSystemAliasesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
