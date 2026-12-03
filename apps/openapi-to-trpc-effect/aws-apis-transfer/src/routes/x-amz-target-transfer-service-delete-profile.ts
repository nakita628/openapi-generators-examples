import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProfileRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteProfileRouter = t.router({
  postXAmzTargetTransferServiceDeleteProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProfileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
