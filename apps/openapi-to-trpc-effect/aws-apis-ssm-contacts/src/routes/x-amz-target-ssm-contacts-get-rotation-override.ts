import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRotationOverrideRequestSchema, GetRotationOverrideResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetRotationOverrideRouter = t.router({
  postXAmzTargetSSMContactsGetRotationOverride: t.procedure
    .input(Schema.toStandardSchemaV1(GetRotationOverrideRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRotationOverrideResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
