import { initTRPC, TRPCError } from '@trpc/server'
import { CreateScriptRequestSchema, CreateScriptResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateScriptRouter = t.router({
  postXAmzTargetAWSGlueCreateScript: t.procedure
    .input(CreateScriptRequestSchema)
    .output(CreateScriptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
