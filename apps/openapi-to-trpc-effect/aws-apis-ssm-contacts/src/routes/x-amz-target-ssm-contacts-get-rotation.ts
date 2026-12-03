import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRotationRequestSchema, GetRotationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetRotationRouter = t.router({
  postXAmzTargetSSMContactsGetRotation: t.procedure
    .input(Schema.toStandardSchemaV1(GetRotationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRotationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
