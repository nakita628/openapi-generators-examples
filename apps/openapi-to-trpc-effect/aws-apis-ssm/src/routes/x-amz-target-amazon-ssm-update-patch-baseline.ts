import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdatePatchBaselineRequestSchema, UpdatePatchBaselineResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdatePatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMUpdatePatchBaseline: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePatchBaselineRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdatePatchBaselineResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
