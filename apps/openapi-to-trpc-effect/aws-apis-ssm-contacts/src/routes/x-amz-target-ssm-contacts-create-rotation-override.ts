import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRotationOverrideRequestSchema,
  CreateRotationOverrideResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsCreateRotationOverrideRouter = t.router({
  postXAmzTargetSSMContactsCreateRotationOverride: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRotationOverrideRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRotationOverrideResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
