import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRotationOverrideRequestSchema,
  DeleteRotationOverrideResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeleteRotationOverrideRouter = t.router({
  postXAmzTargetSSMContactsDeleteRotationOverride: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRotationOverrideRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRotationOverrideResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
