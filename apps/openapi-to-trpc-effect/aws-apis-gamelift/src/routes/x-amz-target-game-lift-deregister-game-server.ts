import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterGameServerInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeregisterGameServerRouter = t.router({
  postXAmzTargetGameLiftDeregisterGameServer: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterGameServerInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
