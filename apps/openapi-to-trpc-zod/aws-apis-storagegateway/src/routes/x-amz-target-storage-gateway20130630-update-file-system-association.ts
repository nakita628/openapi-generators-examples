import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFileSystemAssociationInputSchema,
  UpdateFileSystemAssociationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateFileSystemAssociationRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateFileSystemAssociation: t.procedure
    .input(UpdateFileSystemAssociationInputSchema)
    .output(UpdateFileSystemAssociationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
