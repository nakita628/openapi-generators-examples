import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSMBFileShareInputSchema, UpdateSMBFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSMBFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSMBFileShare: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSMBFileShareInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateSMBFileShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
