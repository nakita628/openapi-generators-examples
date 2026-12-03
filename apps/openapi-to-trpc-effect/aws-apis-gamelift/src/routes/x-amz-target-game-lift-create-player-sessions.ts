import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePlayerSessionsInputSchema, CreatePlayerSessionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreatePlayerSessionsRouter = t.router({
  postXAmzTargetGameLiftCreatePlayerSessions: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePlayerSessionsInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePlayerSessionsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
