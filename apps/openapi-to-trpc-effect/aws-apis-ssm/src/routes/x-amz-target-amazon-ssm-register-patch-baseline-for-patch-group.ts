import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterPatchBaselineForPatchGroupRequestSchema,
  RegisterPatchBaselineForPatchGroupResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupRouter = t.router({
  postXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroup: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterPatchBaselineForPatchGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterPatchBaselineForPatchGroupResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
