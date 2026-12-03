import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBlueprintRunRequestSchema, GetBlueprintRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetBlueprintRunRouter = t.router({
  postXAmzTargetAWSGlueGetBlueprintRun: t.procedure
    .input(Schema.toStandardSchemaV1(GetBlueprintRunRequestSchema))
    .output(Schema.toStandardSchemaV1(GetBlueprintRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
