import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateGameServerGroupInputSchema, UpdateGameServerGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftUpdateGameServerGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGameServerGroupInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateGameServerGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
