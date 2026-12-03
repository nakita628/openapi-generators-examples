import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateBlueprintRequestSchema, UpdateBlueprintResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateBlueprintRouter = t.router({
  postXAmzTargetAWSGlueUpdateBlueprint: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBlueprintRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateBlueprintResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
