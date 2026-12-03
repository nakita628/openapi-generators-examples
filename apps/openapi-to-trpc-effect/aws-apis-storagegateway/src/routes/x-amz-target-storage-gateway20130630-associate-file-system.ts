import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateFileSystemInputSchema, AssociateFileSystemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AssociateFileSystemRouter = t.router({
  postXAmzTargetStorageGateway20130630AssociateFileSystem: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateFileSystemInputSchema))
    .output(Schema.toStandardSchemaV1(AssociateFileSystemOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
