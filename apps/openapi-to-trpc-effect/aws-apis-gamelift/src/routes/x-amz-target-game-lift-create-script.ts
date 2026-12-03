import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateScriptInputSchema, CreateScriptOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateScriptRouter = t.router({
  postXAmzTargetGameLiftCreateScript: t.procedure
    .input(Schema.toStandardSchemaV1(CreateScriptInputSchema))
    .output(Schema.toStandardSchemaV1(CreateScriptOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
