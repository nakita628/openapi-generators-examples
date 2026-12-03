import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePatchBaselineRequestSchema, CreatePatchBaselineResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreatePatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMCreatePatchBaseline: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePatchBaselineRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePatchBaselineResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
