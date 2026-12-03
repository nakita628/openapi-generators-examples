import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRotationRequestSchema, UpdateRotationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsUpdateRotationRouter = t.router({
  postXAmzTargetSSMContactsUpdateRotation: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRotationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRotationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
