import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateScriptInputSchema, UpdateScriptOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateScriptRouter = t.router({
  postXAmzTargetGameLiftUpdateScript: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateScriptInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateScriptOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
