import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateNFSFileShareInputSchema, CreateNFSFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateNFSFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateNFSFileShare: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNFSFileShareInputSchema))
    .output(Schema.toStandardSchemaV1(CreateNFSFileShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
