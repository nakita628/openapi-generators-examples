import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateScriptRequestSchema, CreateScriptResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateScriptRouter = t.router({
  postXAmzTargetAWSGlueCreateScript: t.procedure
    .input(Schema.toStandardSchemaV1(CreateScriptRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateScriptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
