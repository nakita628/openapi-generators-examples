import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFileSystemAssociationInputSchema,
  UpdateFileSystemAssociationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateFileSystemAssociationRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateFileSystemAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFileSystemAssociationInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateFileSystemAssociationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
