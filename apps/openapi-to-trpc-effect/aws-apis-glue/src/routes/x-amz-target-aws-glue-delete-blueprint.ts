import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBlueprintRequestSchema, DeleteBlueprintResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteBlueprintRouter = t.router({
  postXAmzTargetAWSGlueDeleteBlueprint: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBlueprintRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBlueprintResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
