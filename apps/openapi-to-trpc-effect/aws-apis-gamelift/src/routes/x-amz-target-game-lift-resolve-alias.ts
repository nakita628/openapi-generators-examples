import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResolveAliasInputSchema, ResolveAliasOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftResolveAliasRouter = t.router({
  postXAmzTargetGameLiftResolveAlias: t.procedure
    .input(Schema.toStandardSchemaV1(ResolveAliasInputSchema))
    .output(Schema.toStandardSchemaV1(ResolveAliasOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
