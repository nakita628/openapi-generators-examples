import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRotationRequestSchema, CreateRotationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsCreateRotationRouter = t.router({
  postXAmzTargetSSMContactsCreateRotation: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRotationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRotationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
