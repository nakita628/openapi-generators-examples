import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetPatchBaselineForPatchGroupRequestSchema,
  GetPatchBaselineForPatchGroupResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetPatchBaselineForPatchGroupRouter = t.router({
  postXAmzTargetAmazonSSMGetPatchBaselineForPatchGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GetPatchBaselineForPatchGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPatchBaselineForPatchGroupResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
