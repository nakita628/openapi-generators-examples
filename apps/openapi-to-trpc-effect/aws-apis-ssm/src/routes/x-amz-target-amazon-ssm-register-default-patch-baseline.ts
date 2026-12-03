import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterDefaultPatchBaselineRequestSchema,
  RegisterDefaultPatchBaselineResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRegisterDefaultPatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMRegisterDefaultPatchBaseline: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterDefaultPatchBaselineRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterDefaultPatchBaselineResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
