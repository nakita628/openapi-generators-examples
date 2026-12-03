import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteScriptInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteScriptRouter = t.router({
  postXAmzTargetGameLiftDeleteScript: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteScriptInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
