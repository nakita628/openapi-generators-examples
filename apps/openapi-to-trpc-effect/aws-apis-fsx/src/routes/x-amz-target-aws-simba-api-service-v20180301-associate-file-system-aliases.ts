import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateFileSystemAliasesRequestSchema,
  AssociateFileSystemAliasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliasesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliases: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateFileSystemAliasesRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateFileSystemAliasesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
