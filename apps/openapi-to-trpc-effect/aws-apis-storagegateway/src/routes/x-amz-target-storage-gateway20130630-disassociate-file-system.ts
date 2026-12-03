import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateFileSystemInputSchema,
  DisassociateFileSystemOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DisassociateFileSystemRouter = t.router({
  postXAmzTargetStorageGateway20130630DisassociateFileSystem: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateFileSystemInputSchema))
    .output(Schema.toStandardSchemaV1(DisassociateFileSystemOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
