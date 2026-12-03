import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateGameSessionInputSchema, UpdateGameSessionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateGameSessionRouter = t.router({
  postXAmzTargetGameLiftUpdateGameSession: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGameSessionInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateGameSessionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
