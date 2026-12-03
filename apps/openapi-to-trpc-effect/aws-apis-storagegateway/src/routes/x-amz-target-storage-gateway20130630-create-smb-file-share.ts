import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSMBFileShareInputSchema, CreateSMBFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateSMBFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateSMBFileShare: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSMBFileShareInputSchema))
    .output(Schema.toStandardSchemaV1(CreateSMBFileShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
