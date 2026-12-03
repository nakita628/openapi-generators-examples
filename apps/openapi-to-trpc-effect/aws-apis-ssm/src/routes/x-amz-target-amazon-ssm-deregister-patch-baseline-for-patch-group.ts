import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterPatchBaselineForPatchGroupRequestSchema,
  DeregisterPatchBaselineForPatchGroupResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupRouter = t.router({
  postXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterPatchBaselineForPatchGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterPatchBaselineForPatchGroupResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
