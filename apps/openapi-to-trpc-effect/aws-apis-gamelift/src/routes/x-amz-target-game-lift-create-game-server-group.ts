import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateGameServerGroupInputSchema, CreateGameServerGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftCreateGameServerGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGameServerGroupInputSchema))
    .output(Schema.toStandardSchemaV1(CreateGameServerGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
