import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePlayerSessionInputSchema, CreatePlayerSessionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreatePlayerSessionRouter = t.router({
  postXAmzTargetGameLiftCreatePlayerSession: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePlayerSessionInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePlayerSessionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
