import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRotationRequestSchema, DeleteRotationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeleteRotationRouter = t.router({
  postXAmzTargetSSMContactsDeleteRotation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRotationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRotationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
