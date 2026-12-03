import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateGameServerInputSchema, UpdateGameServerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateGameServerRouter = t.router({
  postXAmzTargetGameLiftUpdateGameServer: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGameServerInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateGameServerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
