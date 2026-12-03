import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFileShareInputSchema, DeleteFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteFileShare: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFileShareInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteFileShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
