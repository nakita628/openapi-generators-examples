import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInstanceAccessInputSchema, GetInstanceAccessOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftGetInstanceAccessRouter = t.router({
  postXAmzTargetGameLiftGetInstanceAccess: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstanceAccessInputSchema))
    .output(Schema.toStandardSchemaV1(GetInstanceAccessOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
