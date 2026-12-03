import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBlueprintRequestSchema, GetBlueprintResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetBlueprintRouter = t.router({
  postXAmzTargetAWSGlueGetBlueprint: t.procedure
    .input(Schema.toStandardSchemaV1(GetBlueprintRequestSchema))
    .output(Schema.toStandardSchemaV1(GetBlueprintResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
