import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBlueprintRequestSchema, CreateBlueprintResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateBlueprintRouter = t.router({
  postXAmzTargetAWSGlueCreateBlueprint: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBlueprintRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBlueprintResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
