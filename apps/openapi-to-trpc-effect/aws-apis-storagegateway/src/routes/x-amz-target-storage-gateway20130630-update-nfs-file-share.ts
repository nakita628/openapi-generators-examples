import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateNFSFileShareInputSchema, UpdateNFSFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateNFSFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateNFSFileShare: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNFSFileShareInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateNFSFileShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
