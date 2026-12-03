import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPatchBaselineRequestSchema, GetPatchBaselineResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetPatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMGetPatchBaseline: t.procedure
    .input(Schema.toStandardSchemaV1(GetPatchBaselineRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPatchBaselineResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
