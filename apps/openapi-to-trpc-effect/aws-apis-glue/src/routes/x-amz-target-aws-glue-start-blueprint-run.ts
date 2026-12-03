import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartBlueprintRunRequestSchema, StartBlueprintRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartBlueprintRunRouter = t.router({
  postXAmzTargetAWSGlueStartBlueprintRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartBlueprintRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartBlueprintRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
