import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteGameServerGroupInputSchema, DeleteGameServerGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftDeleteGameServerGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGameServerGroupInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteGameServerGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
