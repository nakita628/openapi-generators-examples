import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDefaultPatchBaselineRequestSchema,
  GetDefaultPatchBaselineResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetDefaultPatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMGetDefaultPatchBaseline: t.procedure
    .input(Schema.toStandardSchemaV1(GetDefaultPatchBaselineRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDefaultPatchBaselineResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
