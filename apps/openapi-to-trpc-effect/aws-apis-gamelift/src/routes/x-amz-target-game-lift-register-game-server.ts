import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterGameServerInputSchema, RegisterGameServerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftRegisterGameServerRouter = t.router({
  postXAmzTargetGameLiftRegisterGameServer: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterGameServerInputSchema))
    .output(Schema.toStandardSchemaV1(RegisterGameServerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
