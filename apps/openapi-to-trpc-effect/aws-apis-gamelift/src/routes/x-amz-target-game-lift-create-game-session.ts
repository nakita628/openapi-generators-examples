import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateGameSessionInputSchema, CreateGameSessionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateGameSessionRouter = t.router({
  postXAmzTargetGameLiftCreateGameSession: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGameSessionInputSchema))
    .output(Schema.toStandardSchemaV1(CreateGameSessionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
