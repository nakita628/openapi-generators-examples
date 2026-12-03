import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePatchBaselineRequestSchema, DeletePatchBaselineResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeletePatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMDeletePatchBaseline: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePatchBaselineRequestSchema))
    .output(Schema.toStandardSchemaV1(DeletePatchBaselineResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
