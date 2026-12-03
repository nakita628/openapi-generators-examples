import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGameSessionLogUrlInputSchema, GetGameSessionLogUrlOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftGetGameSessionLogUrlRouter = t.router({
  postXAmzTargetGameLiftGetGameSessionLogUrl: t.procedure
    .input(Schema.toStandardSchemaV1(GetGameSessionLogUrlInputSchema))
    .output(Schema.toStandardSchemaV1(GetGameSessionLogUrlOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
